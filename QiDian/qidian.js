// 起点读书响应清理脚本
// 接口处理思路参考 app2smile/rules 与可莉起点读书去广告插件
// 配合 QiDian-Loon.lpx 使用：开屏、书架广告等由插件整段拦截，本脚本只改响应内容。
const url = $request.url;
let body = $response.body;

try {
  const obj = JSON.parse(body);
  const data = obj && obj.Data;
  if (data) {
    if (url.includes("/v2/deeplink/geturl")) {
      // 冷启动强制跳转精选页
      if (data.ActionUrl) data.ActionUrl = "";
    } else if (url.includes("/v2/dailyrecommend/getdailyrecommend")) {
      // 每日导读
      if (Array.isArray(data.Items)) data.Items = [];
    } else if (url.includes("/v1/bookshelf/getHoverAdv")) {
      // 书架右下角悬浮活动/广告图标
      if (Array.isArray(data.ItemList)) data.ItemList = [];
    } else if (url.includes("/v3/user/getaccountpage")) {
      // 精简我的页面：福利按钮列表
      delete data.BenefitButtonList;
    } else if (url.includes("/v1/client/getconf")) {
      // 发现页活动弹窗、福袋、活动返回推送频率
      if (data.ActivityPopup) data.ActivityPopup = null;
      delete data.LuckBag;
      delete data.ActivityPageBackPushNoticeFrequency;
      // 书架悬浮活动图标配置
      if (data.ActivityIcon && data.ActivityIcon.EndTime) {
        data.ActivityIcon.StartTime = 0;
        data.ActivityIcon.EndTime = 0;
        delete data.ActivityIcon.Actionurl;
        delete data.ActivityIcon.Icon;
      }
      // WolfEye=1 时部分流量走 TCP 绕过 MITM，改 0 强制 HTTPS
      if (data.WolfEye === 1) data.WolfEye = 0;
      // 青少年模式弹窗
      if (data.CloudSetting && data.CloudSetting.TeenShowFreq === "1") {
        data.CloudSetting.TeenShowFreq = "0";
      }
      // 搜索页允许搜用户
      if (data.EnableSearchUser !== "1") data.EnableSearchUser = "1";
    }
    body = JSON.stringify(obj);
  }
} catch (e) {
  // 非 JSON 或结构变化时原样放行，不阻断正常使用
}

$done({ body });
