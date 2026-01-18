import diagnostics_channel from "node:diagnostics_channel";
const channelError = diagnostics_channel.channel("error");
const channelInfo = diagnostics_channel.channel("info");
const channelWarn = diagnostics_channel.channel("warn");
const channelHttp = diagnostics_channel.channel("http");
channelInfo.subscribe((m, name) => {
  console.log(`{"level" : "${name}", "message" : "${m}"}`);
});
channelError.subscribe((m, name) => {
  console.log(`{"level" : "${name}", "message" : "${m}"}`);
});
channelWarn.subscribe((m, name) => {
  console.log(`{"level" : "${name}", "message" : "${m}"}`);
});
channelHttp.subscribe((m, name) => {
  console.log(`{"level" : "${name}", "message" : "${m}"}`);
});

export { channelInfo, channelError, channelHttp, channelWarn };
