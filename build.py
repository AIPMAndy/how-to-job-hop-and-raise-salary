#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从任务单一JSON数据源生成离线互动首页。开发时先修改data/tasks.json。"""
from pathlib import Path
import json, html
from reader_meta import reader_html
PV = '<script data-aw="pv-v1">\n(() => {\n if (location.origin!==\'https://aipmandy.github.io\' || top!==self || window.__awVisible || navigator.doNotTrack===\'1\' || navigator.globalPrivacyControl || navigator.webdriver) return;\n const path=\'/how-to-job-hop-and-raise-salary/\';\n if (path===\'/\' ? ![\'/\',\'/index.html\'].includes(location.pathname) : !location.pathname.startsWith(path)) return;\n window.__awVisible=true;\n let sent=false;\n function show(){\n  if(sent || document.visibilityState!==\'visible\' || document.prerendering)return;\n  requestAnimationFrame(()=>requestAnimationFrame(()=>{\n   if(sent || document.visibilityState!==\'visible\' || document.prerendering)return;\n   sent=true;\n   document.removeEventListener(\'visibilitychange\',show);\n   fetch(\'https://metaver.vip/api/analytics/collect\',{method:\'POST\',credentials:\'omit\',referrerPolicy:\'no-referrer\',keepalive:true,body:JSON.stringify({type:\'PAGE_VIEW\',path,target:\'pages:visible-v1\'})}).catch(()=>{});\n  }));\n }\n document.addEventListener(\'visibilitychange\',show);\n show();\n})();\n</script>'

AUTHOR_LINK = '<a href="https://metaver.vip/" target="_blank" rel="noopener noreferrer">Andy个人官网 ↗</a>'
AUTHOR_CONTACT = '求职、职业发展及 AI 应用等相关咨询，可自愿联系微信 <strong>AIPMAndy</strong> · <a href="https://metaver.vip/" target="_blank" rel="noopener noreferrer">Andy个人官网 ↗</a>。免费攻略可独立使用，咨询不承诺录用或涨薪结果。'

def main():
    here=Path(__file__).resolve().parent
    data=json.loads((here/'data/tasks.json').read_text(encoding='utf-8'))
    CSS=(here/'assets/app.css').read_text(encoding='utf-8')
    JS=(here/'assets/app.js').read_text(encoding='utf-8')
    cover=(here/'assets/cover.html.in').read_text(encoding='utf-8')
    chapters=[]
    for ch in data['chapters']:
        group=[x for x in data['tasks'] if x['phase']==ch['code']]
        chapters.append((ch['code'],ch['title'],ch['description'],group))
    opts=''.join(f'<option value="{html.escape(code)}">{i:02} · {html.escape(title)}</option>' for i,(code,title,desc,items) in enumerate(chapters))
    nav=''.join(f'<button type="button" data-phase="{html.escape(code)}">{i:02} {html.escape(title)}</button>' for i,(code,title,desc,items) in enumerate(chapters))
    groups=[]
    for i,(code,title,desc,items) in enumerate(chapters):
        for k,t in enumerate(items,1):
            groups.append(f"""<article class=\"card task-card\" data-phase=\"{html.escape(code)}\" data-id=\"{t['id']}\"><div class=\"eyebrow2\">第{i:02}章 · {html.escape(title)} · {k}/{len(items)}</div><div class=\"task-row\"><input type=\"checkbox\" class=\"task-check\" id=\"check-{t['id']}\" data-id=\"{t['id']}\" aria-label=\"完成：{html.escape(t['title'],quote=True)}\"><div class=\"task-body\"><h2><label for=\"check-{t['id']}\">{html.escape(t['title'])}</label></h2><div class=\"small-label\">具体怎么做</div><p class=\"value\">{html.escape(t['action'])}</p><div class=\"small-label\">完成凭证</div><p class=\"value\">{html.escape(t['proof'])}</p><div class=\"small-label\">卡住怎么办</div><p class=\"value\">{html.escape(t['blocked'])}</p><p><a href="guides/{code}.html" target="_blank" rel="noopener noreferrer">阅读本章完整攻略 ↗</a></p></div></div></article>""")
    title=data['name'];slug=data['slug'];safe=lambda x:html.escape(x,quote=True)
    JOB_LD = '<script type="application/ld+json">' + json.dumps({"@context":"https://schema.org","@graph":[{"@type":"Person","@id":"https://github.com/AIPMAndy#person","name":"AI酋长Andy","alternateName":["AI Chief Andy","AIPMAndy"],"url":"https://metaver.vip/","sameAs":["https://x.com/AIPMAndy","https://github.com/AIPMAndy","https://metaver.vip/"],"jobTitle":"流量 AI 联合创始人、星觉 AI 创始人","worksFor":{"@type":"Organization","name":"星觉科技"},"address":{"@type":"PostalAddress","addressLocality":"北京","addressCountry":"CN"},"description":"AI酋长Andy（AI Chief Andy，GitHub / X @AIPMAndy）：流量 AI 联合创始人、星觉 AI 创始人。星觉科技，北京。"},{"@type":"Book","@id":"https://aipmandy.github.io/how-to-job-hop-and-raise-salary/#work","name":"普通人跳槽涨薪保姆级指南","url":"https://aipmandy.github.io/how-to-job-hop-and-raise-salary/","inLanguage":"zh-CN","author":{"@id":"https://github.com/AIPMAndy#person"},"publisher":{"@id":"https://github.com/AIPMAndy#person"}}]}, ensure_ascii=False, separators=(",", ":")) + "</script>"
    page=f"""<!doctype html><html lang="zh-CN"><head>
<meta name="description" content="跳槽一年能多拿多少钱？比较两份工作的固定税前年现金，拆分奖金、一次性补贴与跳槽成本。附回本计算器、谈薪准备、50 项任务和 124 页指南。">
<meta name="theme-color" content="#15201d">
<meta property="og:title" content="跳槽涨薪计算器｜Offer 对比与谈薪指南 · Andy">
<meta property="og:description" content="跳槽一年能多拿多少钱？比较两份工作的固定税前年现金，拆分奖金、一次性补贴与跳槽成本。附回本计算器、谈薪准备、50 项任务和 124 页指南。">
<meta property="og:image" content="https://aipmandy.github.io/how-to-job-hop-and-raise-salary/assets/preview.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="跳槽涨薪计算器｜Offer 对比与谈薪指南 · Andy">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://aipmandy.github.io/how-to-job-hop-and-raise-salary/assets/preview.png">
<meta name="twitter:title" content="跳槽涨薪计算器｜Offer 对比与谈薪指南 · Andy">
<meta name="twitter:description" content="跳槽一年能多拿多少钱？比较两份工作的固定税前年现金，拆分奖金、一次性补贴与跳槽成本。附回本计算器、谈薪准备、50 项任务和 124 页指南。">
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>跳槽涨薪计算器｜Offer 对比与谈薪指南 · Andy</title>{JOB_LD}<link rel="canonical" href="https://aipmandy.github.io/how-to-job-hop-and-raise-salary/"><meta property="og:type" content="website"><meta property="og:url" content="https://aipmandy.github.io/how-to-job-hop-and-raise-salary/"><meta name="twitter:site" content="@AIPMAndy"><style>{CSS}</style><link rel="alternate" type="text/plain" href="llms.txt" title="手册导读 (text)"></head><body>{cover}<div class="reader"><nav class="also" aria-label="参考资料"><a href="compare.html"><span data-en="Break-even comparison">跳槽回本对比</span></a><a href="evidence/index.html"><span data-en="Evidence">研究与数据</span></a><a href="pdf/how-to-job-hop-and-raise-salary-guide.pdf"><span data-en="Download PDF">下载 PDF</span></a><a href="https://github.com/AIPMAndy/how-to-survive-unemployment"><span data-en="Job loss guide">失业自救指南</span></a></nav>
<section class="tool card" id="calc" aria-label="辅助决策工具"></section><h2 data-en="Choose tasks by chapter">按章节选任务</h2><nav class="chap-nav" aria-label="章节筛选"><button type="button" data-phase="all" class="active">全部章节</button>{nav}</nav><section class="bar" id="tasks"><strong id="progress" class="kpi" aria-live="polite">已完成 0 / 50 项</strong><span id="shown" class="kpi">当前显示50项</span><input id="search" type="search" placeholder="搜索任务、行动或困难" aria-label="搜索任务"><select id="phase-filter" aria-label="筛选章节"><option value="all">全部章节</option>{opts}</select><button id="export" type="button">导出进度</button><button id="import" type="button">导入进度</button><input id="upload" type="file" accept="application/json,.json" hidden><button id="print" type="button">打印</button></section><div id="no-result" role="status">没有符合条件的任务，换个关键词试试。<button type="button" id="clear-query" data-en="Clear search">清空搜索</button></div><section class="grid" aria-label="行动卡">{''.join(groups)}</section><footer><p><a href="llms.txt"><span data-en="Reading guide (text)">手册导读（文本）</span></a></p>{AUTHOR_CONTACT}勿在公开Issue发布个人工资、合同或公司机密。<p>最后整理：{data['last_reviewed']}。薪酬和职位的法律、商业与个案限制须自行核对。</p></footer></div></main><script>{JS}</script>{PV}
</body></html>"""
    (here/'index.html').write_text(page,encoding='utf-8')
    # 同步重新生成Markdown章节，避免互动页和手册出现两个版本。
    (here/'guides').mkdir(exist_ok=True)
    for ci,ch in enumerate(data['chapters']):
        group=[x for x in data['tasks'] if x['phase']==ch['code']]
        rows=[f"# 第{ci:02d}章 · {ch['title']}", '',ch['description'],'',
              '> 读法：每步有具体操作、完成凭证、卡住怎么办。敏感资料只留在本人私有目录。', '']
        for ti,t in enumerate(group,1):
            rows += [f"## {ti}. {t['title']}", '',f"**具体操作：** {t['action']}", '',
                     f"**完成凭证：** {t['proof']}", '',f"**卡住怎么办：** {t['blocked']}", '',
                     '- [ ] 完成并留存合规凭证', '']
        # 追加编辑版深入章节（单独维护；重新构建不会丢失）
        deepfile=here/'deepdives'/f"{ch['code']}.md"
        if deepfile.exists():
            rows += ['',deepfile.read_text(encoding='utf-8').strip(),'']
        rows += ['---','','[返回总览](../README.md) · [离线互动任务页](../index.html)','']
        (here/'guides'/f"{ch['code']}.md").write_text('\n'.join(rows),encoding='utf-8')

    # 在开发环境有mistune时生成适合手机阅读的纯静态HTML章节。生成文件可直接提交，读者无须安装任何依赖。
    try:
        import mistune
        markdown=mistune.create_markdown(escape=True,plugins=['table','strikethrough','task_lists','url'])
    except ImportError:
        markdown=None
    reading_css="""
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;background:#f5f6f9;color:#1d2939;font:16px/1.85 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft Yahei',sans-serif}a{color:#275bc4}nav{background:#131e30;color:white;padding:16px max(18px,calc((100vw - 840px)/2));display:flex;gap:18px;flex-wrap:wrap}nav a{color:#fff;text-decoration:none}article{margin:28px auto;padding:30px 40px;max-width:860px;background:white;border:1px solid #e7e9ed;border-radius:18px}h1{font-size:30px;line-height:1.35}h2{font-size:23px;margin-top:34px;border-bottom:1px solid #e7e9ed;padding-bottom:7px}h3{font-size:18px}table{display:block;overflow-x:auto;border-collapse:collapse;white-space:normal;margin:15px 0}th,td{border:1px solid #dfe4ea;padding:9px 12px;text-align:left;min-width:90px}th{background:#f3f5f9}blockquote{border-left:4px solid #427be1;background:#f3f7ff;padding:3px 15px;margin:18px 0}code{word-break:break-word;background:#f1f3f7;border-radius:4px;padding:2px 5px}pre{overflow:auto;padding:15px;background:#161e2b;color:#fff;border-radius:9px}pre code{background:none}li{margin:7px 0}p{overflow-wrap:anywhere}footer{max-width:860px;margin:20px auto 55px;padding:0 18px;font-size:13px;color:#627081}@media(max-width:650px){article{margin:10px 8px;padding:18px 17px;border-radius:12px;font-size:15px}h1{font-size:24px}h2{font-size:20px}}
"""
    if markdown:
        for ch in data['chapters']:
            code=ch['code']
            source=(here/'guides'/f'{code}.md').read_text(encoding='utf-8')
            rendered=markdown(source)
            htmlpage=f'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{html.escape(ch["title"],quote=True)}的完整免费职业实操指南"><title>{html.escape(ch["title"])} | {html.escape(title)}</title><style>{reading_css}</style></head><body><nav><a href="../index.html">互动任务</a><a href="../read.html">全部章节</a><a href="../evidence/index.html">证据资料库</a><a href="../README.md">GitHub README</a>{AUTHOR_LINK}</nav><article>{rendered}</article><footer>{AUTHOR_CONTACT}<p>免费开源指南｜2026-10-12核验关键来源｜个人经历与公司资料请保密｜不承诺晋升或录用</p></footer></body></html>'
            (here/'guides'/f'{code}.html').write_text(reader_html(htmlpage, f"guides/{code}.html"),encoding='utf-8')
        cards=''.join(f'<a class="ch" href="guides/{ch["code"]}.html"><small>第{i:02}章</small><strong>{html.escape(ch["title"])}</strong><p>{html.escape(ch["description"])}</p></a>' for i,ch in enumerate(data['chapters']))
        read=f'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)}｜阅读全部章节</title><style>{reading_css}.chapters{{display:grid;grid-template-columns:1fr 1fr;gap:13px}}a.ch{{border:1px solid #e3e7ed;border-radius:12px;padding:18px;text-decoration:none;color:#1d2939}}a.ch:hover{{border-color:#427be1;background:#f7faff}}a.ch strong{{display:block;font-size:17px}}a.ch p{{color:#687589;font-size:13px;margin:5px 0}}a.ch small{{color:#427be1}}@media(max-width:650px){{.chapters{{grid-template-columns:1fr}}}}</style></head><body><nav><a href="index.html">互动首页</a><a href="evidence/index.html">证据资料库</a><a href="https://github.com/AIPMAndy/{slug}" rel="noopener noreferrer">仓库主页</a>{AUTHOR_LINK}</nav><article><h1>{html.escape(title)}</h1><p>选你最需要的一章。全部内容静态HTML，离线可读，无须登录或第三方插件。</p><div class="chapters">{cards}</div></article><footer>{AUTHOR_CONTACT}</footer></body></html>'
        (here/'read.html').write_text(reader_html(read, "read.html"),encoding='utf-8')
    else:
        print('mistune not installed: keeping existing chapter HTML, install optional "mistune>=3,<4" to regenerate them')

    # Build an offline-responsive evidence library from checked, machine-readable source_registry.csv.
    import csv
    regfile=here/'evidence/source_registry.csv'
    if regfile.exists():
        with regfile.open(encoding='utf-8-sig',newline='') as fin:
            records=list(csv.DictReader(fin))
        ecards=[]
        for source in records:
            def v(k): return html.escape(source[k])
            ecards.append(f'<section class="card evidence"><span class="kind">{v("source_type")} · {v("evidence_id")}</span><h2>{v("title")}</h2><dl><dt>原始样本与范围</dt><dd>{v("sample_or_scope")}</dd><dt>研究或法规实际证明</dt><dd>{v("observed_result")}</dd><dt>不可以外推的地方</dt><dd class="warn">{v("limitation")}</dd><dt>读者该做什么</dt><dd>{v("reader_action")}</dd></dl><a class="link" href="{html.escape(source["original_url"],quote=True)}" rel="noopener noreferrer" target="_blank">核对原始研究 / 官方文件 ↗</a></section>')
        evcss="body{margin:0;background:#f6f7fb;color:#182338;font:15px/1.75 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:1050px;margin:auto;padding:24px 18px 80px}.hero{border-radius:23px;background:#101b2d;color:#f6faff;padding:36px 40px}.hero h1{font-size:33px;margin:0 0 10px}.hero p{max-width:760px;color:#ccd8e9}a{color:#2963d4}.hero a{color:#fff}.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:24px}.card{background:white;border-radius:17px;padding:24px;border:1px solid #e2e7f0}.card h2{font-size:19px;margin:7px 0 15px}.kind{font-size:12px;color:#3165ae;font-weight:700}dt{font-weight:700;color:#354966;margin-top:11px;font-size:13px}dd{margin:3px 0 9px;font-size:14px}.warn{color:#9b513e}.link{display:inline-block;padding-top:9px;font-weight:700}footer{color:#6a788b;font-size:12px;margin-top:24px}@media(max-width:670px){.grid{grid-template-columns:1fr}.hero{padding:25px 22px}.hero h1{font-size:26px}.card{padding:19px}}"
        evpage='<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>真实研究证据库 · '+html.escape(title)+'</title><style>'+evcss+'</style></head><body><main><header class="hero"><nav aria-label="主要导航"><a href="../index.html">← 返回互动首页</a> · <a href="../read.html">阅读完整章节</a> · '+AUTHOR_LINK+'</nav><h1>真实研究与原始证据库</h1><p>'+str(len(records))+'条资料，逐条注明原始样本、实际结论、适用边界和可执行行动。原始来源由出版机构提供；不保证求职与晋升结果。更新日期：2026-10-12。</p></header><div class="grid">'+''.join(ecards)+'</div><footer>'+AUTHOR_CONTACT+'<p>本站仅对外链接官方/原始出处；数据与职位可能更新，不采集用户输入。</p></footer></main></body></html>'
        (here/'evidence/index.html').write_text(reader_html(evpage, "evidence/index.html"),encoding='utf-8')
    print('generated index.html with',len(data['tasks']),'tasks')

if __name__=='__main__':main()
