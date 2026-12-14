const dictionary={
'3D 迷宫仿真':'3D Maze Simulator','收起侧栏':'Hide panel','展开侧栏':'Show panel','保存记录':'Save run','加载记录':'Load run','导出分析 ZIP':'Analysis ZIP','工程调试':'Engineering','比赛计时':'Competition','工程 · 无总时限':'No total limit','剩余':'left','晋级':'Advance to','新比赛':'New match','探图预算（分钟）':'Mapping limit (min)','0 不限':'0 = unlimited','本轮':'Run','探图不限时':'Unlimited','下载地图':'Map JSON','结束并保存':'End & save','尚无存档':'No route saved','已保存可竞速路线':'Route saved','已保留部分地图，未发现终点':'Partial map saved',
'探图预算按仿真时间计算。比赛从首次运行开始连续计时 30 分钟，暂停也计时，倍速只影响车辆。复位保留存档，刷新网页会清空。':'Mapping uses simulation time. The 30-minute match clock keeps running during pauses. Reloading clears saved maps.',
'左下出发':'Bottom left','右下出发':'Bottom right','右上出发':'Top right','左上出发':'Top left','闭环训练场':'Loop course','随机迷宫':'Random maze','种子':'Seed','运行':'Run','暂停':'Pause','复位':'Reset','导出 CSV':'Export CSV','事件 JSON':'Events JSON',
'自由':'Orbit','正交俯视':'Top','跟随':'Chase','车头':'Front','传感器':'Sensors','全场':'Arena','特写':'Close','爆炸图':'Exploded','高画质':'High quality','光斑':'IR spots','轨迹':'Trail','示意线缆':'Cables','全屏':'Fullscreen','八路红外':'IR array','左 → 右':'Left → right','数字输出（1 为黑） / 当前黑线覆盖率':'Digital (1 = black) / current coverage',
'时间轴':'Timeline','回放':'Replay','暂停回放':'Pause replay','回到末尾':'Go to end','从此分支':'Branch here','返回原分支':'Restore parent','下一控制周期':'Next control tick','跳至事件':'Jump to event','实时示波器':'Oscilloscope','悬停读数，点击定位。回看时可创建分支再改 PID。':'Hover to inspect or click to seek. Branch before changing PID.','分支起点':'Branched at','正在回看':'Review','比赛期间锁定回放':'Replay disabled in a match',
'控制器输入':'Controller inputs','控制器':'Controller','混合探索':'Hybrid','洪泛':'Flood','前沿评估':'Frontier','自适应混合':'Adaptive','最近前沿':'Nearest frontier','深度优先':'DFS','左手法则':'Left hand','智能结束':'Smart stop','首次到达':'First arrival','全部探索':'Explore all','估算耗时':'Estimated time','距离最短':'Distance','转弯加权':'Turn penalty','重新探索':'New map run','按已知地图竞速':'Race saved route','相对地图 · 橙色短线为未知出口，绿色为已知最优路线，多个终点节点表示同一黑块的不同入口':'Relative map · Orange stubs are unexplored. Green marks the best known route. Goal nodes are entrances to one patch.',
'个节点':'nodes','尚未找到终点':'Goal not found','已知路线':'Known route','已知最短':'Shortest known','所选路线':'Selected','到达终点后显示已知路线长度':'Route lengths appear after goal detection.',
'按 1–8 切换视角。自由、特写与爆炸图可拖动旋转、滚轮缩放。青色轨迹记录驱动轴位置，光斑颜色显示延迟后的数字读数。':'Keys 1–8 select cameras. Drag or zoom in orbit, close and exploded views. The trail shows axle position. Spot colors show delayed readings.',
'闭环参数':'Control tuning','实时生效':'Live','恢复控制参数':'Reset tuning','竞速上限':'Race limit','目标':'Target','轮速':'Wheel speed','驱动':'Drive','定位':'Position','姿态':'Orientation','电源':'Power','零偏':'Bias','角速度':'Yaw rate','编码器':'Encoder','陀螺仪':'Gyroscope','融合航向':'Fused yaw','循迹误差':'Line error','反馈':'Feedback','红外':'IR',
'取消勾选后对应输入置零。下方光斑与八路读数仍显示探头观测。':'Unchecked inputs read zero in the controller. Spots still show measurements.','物理真值':'Ground truth','仅供观察':'Display only','时间':'Time','速度':'Speed','航向':'Yaw','轮胎状态':'Contact','滚动':'Rolling','滑动':'Sliding','电流':'Current','起步横移 mm（正值向左）':'Initial offset in mm (+ left)','居中复位':'Center & reset',
'调整模型参数　·　修改后点击应用并复位':'Physical parameters · Apply to reset','应用并复位':'Apply & reset','恢复默认参数':'Restore defaults','◆ 设计值或 CAD 推算，其余为未标定估算或测试设置。质量与惯量独立。正偏差使右轮更快。':'◆ Design or CAD value. Others are estimates or test settings. Positive bias speeds up the right wheel.',
'质量':'Mass','偏航惯量':'Yaw inertia','轮距':'Track','轮半径':'Radius','驱动轴承重比例':'Drive axle load','空载':'Free','堵转力矩':'Stall torque','时间常数':'Response','死区比例':'Dead zone','电机偏差':'Motor bias','电压':'Voltage','内阻':'Resistance','容量':'Capacity','静摩擦系数':'Static friction','动摩擦系数':'Kinetic friction','滚动阻力系数':'Rolling resistance','探头前距':'IR offset','探头间距':'IR pitch','光学高度':'IR height','判黑阈值':'Threshold','通道阈值偏差':'Threshold spread','噪声幅度':'Noise','环境光偏移':'Ambient','黑反射率':'Black reflectance','白反射率':'White reflectance','延迟':'Delay','线宽':'Width','随机种子':'Noise seed',
'探索出发':'Mapping start','竞速出发':'Race start','探索完成':'Mapping done','竞速到达':'Goal reached','探索':'Mapping','竞速':'Race','驶离起点':'Leaving start','循迹':'Tracking','前探':'Probe','轴心定位':'Align axle','制动':'Brake','转向':'Turn','搜线':'Search','倒车':'Reverse','终点色块':'Goal patch','退出黑块':'Exit patch','掉头回线':'Line reacquired','回线制动':'Reacquisition brake','前左右':'F/L/R','格':'cells','手动结束':'Manual stop','探图预算用完':'Mapping timeout','比赛时间用完':'Match over','全黑持续':'All black for','丢线停车':'Line lost','起点出线失败':'Start failure','动作超时':'Motion timeout','返回起点':'Return to start','出口与记录冲突':'Exit mismatch','里程与记录冲突':'Distance mismatch','来线确认失败':'Return line missing','退出未找到来线':'Exit line missing','反馈异常':'Feedback fault','重复路口无进展，改走最近未知出口':'Loop detected. Redirecting to nearest frontier.',
'起点和终点尺寸按示意图估算。探路时若仍需探索，确认终点后会倒退、回线、掉头。首次到达模式与竞速模式在终点停车。探索完成后点击竞速，将小车重新放回起点。复位清空本轮日志，已完成地图在本页按起点、场地和种子缓存。改变探索策略或结束条件会复位。路线计价的修改在下次启动时用于控制器。':'Patch sizes are estimated. First arrival and race modes stop at the goal. Other modes can reverse and turn back. Changing strategy resets the run. Route costs apply on the next start.'
}
const words=Object.keys(dictionary).sort((a,b)=>b.length-a.length),originals=new WeakMap()
let english=false
function translate(root){
 if(!root||root.nodeType===8)return
 if(root.nodeType===3){
  if(root.parentElement?.id==='lang')return
  let value=root.data
  if(!english){if(originals.has(root)){root.data=originals.get(root);originals.delete(root)}return}
  if(!/[一-龥]/.test(value)||originals.has(root))return
  originals.set(root,value)
  if(value.startsWith('洪泛 ·'))value='Flood fill favors short paths from the current pose to the center.'
  if(value.startsWith('A* 前沿'))value='Frontier score combines known cost from start and optimistic remaining cost.'
  if(value.startsWith('自适应 ·'))value='Adaptive scoring favors nearby exits as the time budget shrinks.'
  for(const w of words)if(value.includes(w))value=value.split(w).join(dictionary[w])
  root.data=value
 }else for(let n of root.childNodes)translate(n)
}
new MutationObserver(changes=>{if(english)for(const x of changes)for(const n of x.addedNodes)translate(n)}).observe(document.querySelector('main'),{childList:true,subtree:true})
$('lang').onclick=()=>{english=!english;$('lang').textContent=english?'中文':'EN';translate(document.querySelector('main'))}
$('collapse').onclick=()=>{$('collapse').textContent=document.body.classList.toggle('wide')?'展开侧栏':'收起侧栏'}
