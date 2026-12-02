#property strict
#property version "1.00"
// Piloto Tickmill USD: somente leitura. Não contém funções de negociação.
input string Chave="";
const string url="https://quadrantes-journal.vercel.app/api/mt5/sync";
string login,server,file; datetime cursor,until,heartbeat; ulong ids[]; int pos=0; bool pending=false;
string stamp(datetime d){string s=TimeToString(d,TIME_DATE|TIME_SECONDS);StringReplace(s,".","-");StringReplace(s," ","T");return s;}
int send(string trade){
 string msg="{\"account\":\""+login+"\",\"trade\":"+trade+"}",headers;
 char data[],reply[];int n=StringToCharArray(msg,data,0,WHOLE_ARRAY,CP_UTF8);
 if(n<2)return -1;ArrayResize(data,n-1);
 int status=WebRequest("POST",url,"Authorization: Bearer "+Chave+"\r\nContent-Type: application/json\r\n",5000,data,reply,headers);
 if(status!=204)PrintFormat("Quadrantes: HTTP %d / erro MT5 %d. Confira conta, chave, URL permitida e conexão.",status,GetLastError());
 return status;
}
int OnInit(){
 login=IntegerToString(AccountInfoInteger(ACCOUNT_LOGIN));server=AccountInfoString(ACCOUNT_SERVER);
 string broker=AccountInfoString(ACCOUNT_COMPANY)+" "+server;StringToLower(broker);
 if(StringLen(Chave)!=64||StringFind(broker,"tickmill")<0||AccountInfoString(ACCOUNT_CURRENCY)!="USD"){Print("Requer chave pessoal e conta Tickmill em USD.");return INIT_PARAMETERS_INCORRECT;}
 file="QuadrantesSync1_"+login+".txt";
 int f=FileOpen(file,FILE_READ|FILE_TXT|FILE_ANSI);
 if(f!=INVALID_HANDLE){cursor=(datetime)StringToInteger(FileReadString(f));FileClose(f);}
 return EventSetTimer(10)?INIT_SUCCEEDED:INIT_FAILED;
}
void OnDeinit(const int reason){EventKillTimer();}
// 1 = posição encerrada, 0 = ignorar, -1 = tentar novamente.
int build(ulong id,string &body){
 if(!HistorySelectByPosition(id))return -1;
 double vi=0,vo=0,pi=0,po=0,gross=0,charges=0;datetime first=0,last=0;string sym="",side="";
 for(int j=0;j<HistoryDealsTotal();j++){
  ulong t=HistoryDealGetTicket(j);if(!t)return -1;
  long type=HistoryDealGetInteger(t,DEAL_TYPE);
  if(type!=DEAL_TYPE_BUY&&type!=DEAL_TYPE_SELL)continue;
  long entry=HistoryDealGetInteger(t,DEAL_ENTRY);datetime dt=(datetime)HistoryDealGetInteger(t,DEAL_TIME);
  double v=HistoryDealGetDouble(t,DEAL_VOLUME),p=HistoryDealGetDouble(t,DEAL_PRICE);
  gross+=HistoryDealGetDouble(t,DEAL_PROFIT)+HistoryDealGetDouble(t,DEAL_SWAP);
  charges+=HistoryDealGetDouble(t,DEAL_COMMISSION)+HistoryDealGetDouble(t,DEAL_FEE);
  if(entry==DEAL_ENTRY_IN){vi+=v;pi+=v*p;if(!first||dt<first)first=dt;side=type==DEAL_TYPE_BUY?"Compra":"Venda";sym=HistoryDealGetString(t,DEAL_SYMBOL);}
  else if(entry==DEAL_ENTRY_OUT||entry==DEAL_ENTRY_OUT_BY){vo+=v;po+=v*p;if(dt>last)last=dt;}
  else {PrintFormat("Quadrantes: posição %I64u com reversão netting; revise pelo relatório.",id);return 0;}
 }
 if(vi<=0||vo<=0||MathAbs(vi-vo)>0.00000001)return 0;
 StringReplace(sym,"\\","\\\\");StringReplace(sym,"\"","\\\"");
 body=StringFormat("{\"position\":\"%I64u\",\"asset\":\"%s\",\"side\":\"%s\",\"open\":\"%s\",\"close\":\"%s\",\"priceIn\":%.10f,\"priceOut\":%.10f,\"qty\":%.8f,\"pnl\":%.8f,\"fees\":%.8f}",id,sym,side,stamp(first),stamp(last),pi/vi,po/vo,vi,gross+MathMax(0,charges),MathMax(0,-charges));
 return 1;
}
void OnTimer(){
 if(!TerminalInfoInteger(TERMINAL_CONNECTED)||login!=IntegerToString(AccountInfoInteger(ACCOUNT_LOGIN))||server!=AccountInfoString(ACCOUNT_SERVER))return;
 datetime now=TimeCurrent();if(!now)return;
 if(!heartbeat||TimeLocal()-heartbeat>=300){if(send("null")!=204)return;heartbeat=TimeLocal();}
 if(!cursor)cursor=now-7*86400;
 if(!pending){
  if(now-5<cursor)return;
  until=(datetime)MathMin(cursor+86400,now-5);
  if(!HistorySelect(cursor,until))return;
  ArrayResize(ids,0);pos=0;
  for(int i=0;i<HistoryDealsTotal();i++){ulong t=HistoryDealGetTicket(i);if(!t)return;
   long e=HistoryDealGetInteger(t,DEAL_ENTRY);
   if(e==DEAL_ENTRY_OUT||e==DEAL_ENTRY_OUT_BY||e==DEAL_ENTRY_INOUT){int n=ArraySize(ids);ArrayResize(ids,n+1);ids[n]=(ulong)HistoryDealGetInteger(t,DEAL_POSITION_ID);}
  }pending=true;
 }
 for(int k=0;k<5&&pos<ArraySize(ids);k++){string body;int result=build(ids[pos],body);
  if(result<0||(result==1&&send(body)!=204))return;pos++;
 }
 if(pos==ArraySize(ids)){cursor=until+1;pending=false;int f=FileOpen(file,FILE_WRITE|FILE_TXT|FILE_ANSI);
  if(f!=INVALID_HANDLE){FileWriteString(f,IntegerToString((long)cursor));FileClose(f);}
 }
}
