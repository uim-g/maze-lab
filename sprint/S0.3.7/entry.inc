<details id="entry35" style="margin:0 0 14px;border-top:1px solid #dde4ea;padding-top:10px">
<summary>斜入路口实验</summary>
<p>独立测试，使用默认控制参数。正角度向左，横移以探头中心为准。蓝格表示检测到黑线。</p>
<div style="display:flex;gap:12px;flex-wrap:wrap">
<label>初始角度 ° <input id="yaw35" type="number" min="-20" max="20" value="15" style="width:72px"></label>
<label>出口组合 <select id="arms35"><option>LR</option><option>FLR</option><option>FL</option><option>FR</option><option>L</option><option>R</option></select></label>
<label>线条宽度 mm <select id="width35"><option>16</option><option>20</option><option selected>24</option></select></label>
<label>横向偏移 mm <select id="off35"><option>-6</option><option selected>0</option><option>6</option></select></label>
<label>入场速度 m/s <select id="vel35"><option>0.20</option><option selected>0.25</option><option>0.30</option></select></label>
</div>
<p>F 前方 · L 左侧 · R 右侧</p>
<output id="result35"></output>
<svg id="plot35" viewBox="0 0 780 136" style="display:block;width:100%;max-width:930px;margin-top:8px"></svg>
</details>
