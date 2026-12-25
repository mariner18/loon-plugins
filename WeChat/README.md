# 微信小程序去广告资源

[订阅插件](../WeChat-MiniProgram.lpx) 的 36 条脚本规则共用本目录的 25 个 JavaScript 文件。两份 JSON 用于横店和可选的美团静态首页。

## 维护方法

在 main 分支修改对应文件，保留文件名大小写和原作者署名。修改脚本后在 Loon 中更新插件并检查脚本缓存。新增或重命名文件时，同步修改仓库根目录插件里的链接。修改前可用 `node --check 文件名.js` 检查语法，运行效果需在 Loon 中验证。

本目录按 3.0 订阅引用的版本整理。茶颜悦色脚本中失效的外部图片改为内嵌透明 GIF，其余文件保留来源内容。上游更新不会自动覆盖本目录。

## 来源和署名

感谢 [zirawell](https://github.com/zirawell)、[ifflagged/Romeo](https://github.com/ifflagged/Romeo)、[可莉](https://hub.kelee.one) 及各脚本原作者。原始资源链接仅用于追溯来源。

| 仓库文件 | 上游来源 |
| --- | --- |
| [zirawell_hengdian.json](./zirawell_hengdian.json) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_hengdian.json) |
| [zirawell_mt_aggregate.json](./zirawell_mt_aggregate.json) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_mt_aggregate.json) |
| [zirawell_wechatApplet.js](./zirawell_wechatApplet.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_wechatApplet.js) |
| [zirawell_meituanwm.js](./zirawell_meituanwm.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_meituanwm.js) |
| [zirawell_manner.js](./zirawell_manner.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_manner.js) |
| [zirawell_zsgj.js](./zirawell_zsgj.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_zsgj.js) |
| [zirawell_qmai.js](./zirawell_qmai.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_qmai.js) |
| [zirawell_wjx.js](./zirawell_wjx.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_wjx.js) |
| [zirawell_yunda.js](./zirawell_yunda.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_yunda.js) |
| [zirawell_foliday.js](./zirawell_foliday.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_foliday.js) |
| [zirawell_cmbcc.js](./zirawell_cmbcc.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_cmbcc.js) |
| [zirawell_freshippo.js](./zirawell_freshippo.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_freshippo.js) |
| [zirawell_tflj.js](./zirawell_tflj.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_tflj.js) |
| [zirawell_ccbHome.js](./zirawell_ccbHome.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_ccbHome.js) |
| [zirawell_zhuanzhuan.js](./zirawell_zhuanzhuan.js) | [zirawell / Romeo](https://raw.githubusercontent.com/ifflagged/Romeo/6c4fa14df0e7d981a9aa7eedcb8ac5ae406e598e/Modules/JavaScript/zirawell/wechatAdBlock/zirawell_zhuanzhuan.js) |
| [kff.js](./kff.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/kff/kff.js) |
| [ems.js](./ems.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/ems/ems.js) |
| [xiaotucc.js](./xiaotucc.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/xiaotucc/xiaotucc.js) |
| [FamilyMart.js](./FamilyMart.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/FamilyMart/FamilyMart.js) |
| [lawson.js](./lawson.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/lawson/lawson.js) |
| [chayanyuese_remove_ads.js](./chayanyuese_remove_ads.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/chayanyuese/chayanyuese_remove_ads.js) |
| [coco.js](./coco.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/coco/coco.js) |
| [qingju.js](./qingju.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/qingju/qingju.js) |
| [alittle-tea.js](./alittle-tea.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/alittle-tea/alittle-tea.js) |
| [M_Stand.js](./M_Stand.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/M_Stand/M_Stand.js) |
| [T3.js](./T3.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/T3/T3.js) |
| [ming.js](./ming.js) | [可莉](https://kelee.one/Resource/JavaScript/WexinMiniPrograms/ming/ming.js) |
