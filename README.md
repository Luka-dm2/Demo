# 棋牌好友局 · 演示
好友组局的棋牌前端演示：斗地主、麻将、大老二、十三支。

## 地址
| 内容 | 地址 |
| --- | --- |
| 演示（手机上效果最好） | https://luka-dm2.github.io/QIPAI/ |
| 动效试播 | https://luka-dm2.github.io/QIPAI/motion/ |
| 拆分版演示 | https://luka-dm2.github.io/QIPAI/src/ |
| 拆分版动效试播 | https://luka-dm2.github.io/QIPAI/src/motion/ |
| 仓库 | https://github.com/Luka-dm2/QIPAI |
| 打包下载（zip） | https://github.com/Luka-dm2/QIPAI/archive/refs/heads/main.zip |

仓库原名 Demo，旧地址 `luka-dm2.github.io/Demo/…` 已失效，请改用上面的地址。

## 演示说明
- 对手由电脑扮演，没有真人联机；充值为模拟入账。
- 钻石、战绩、资料保存在浏览器本地，进行中的牌局刷新后不保留。
- 屏幕右侧的「演示」标签里有特殊房号和各个异常状态的触发入口，只为演示服务。

## 资源与代码
演示页是单文件：图片、字体、样式和脚本都内嵌在 `index.html` 里。下面这些目录把内嵌的内容拆出来单独存放，内容和演示页一致。

| 路径 | 内容 |
| --- | --- |
| `index.html`、`motion/index.html` | 线上演示和动效试播（单文件，内嵌全部资源） |
| `assets/images/` | 25 张图片：扑克 `pk`、`pks`，麻将 `mjh`、`mjr`，头像 `ava`，牌桌背景 `bg`，图标 `icons`，首页插画 `home_*`、`hm_*`，特效 `fx_*` 等（多数是雪碧图） |
| `assets/fonts/` | Inter 字体子集，400、500、600、700 四个字重 |
| `audio/male/`、`audio/female/` | 报牌语音：斗地主男女各 56 句；麻将女声普通话 37 句，男声四川话 4 句（碰、杠、走了、自摸） |
| `src/` | 演示页拆分后的代码：`index.html`、`app.css`、`app.js`，引用 `assets/` 和 `audio/`，可直接打开运行 |
| `src/motion/` | 动效试播页拆分后的代码 |
| `tools/unbundle.py` | 拆分脚本：`python3 tools/unbundle.py .`，再用 prettier 格式化 `src/` 下的 css 和 js |

说明：`src/` 里的代码由构建产物拆分并格式化得到，变量名是压缩后的短名，没有注释；它只用来对照交互和动效，是 H5 写法，不能直接搬进小程序。
