
(()=>{
 const data={"slug": "how-to-job-hop-and-raise-salary", "kind": "salary"};
 const key='andy-career-progress-'+data.slug;
 let checked={};try{checked=JSON.parse(localStorage.getItem(key)||'{}');if(!checked||typeof checked!=='object')checked={}}catch{checked={}}
 const checks=[...document.querySelectorAll('.task-check')],search=document.querySelector('#search'),filter=document.querySelector('#phase-filter'),cards=[...document.querySelectorAll('.task-card')];
 function update(){let n=0;for(const c of checks){c.checked=!!checked[c.dataset.id];c.closest('.task-card').classList.toggle('done',c.checked);if(c.checked)n++}document.querySelector('#progress').textContent=`已完成 ${n} / ${checks.length} 项`};
 function save(){try{localStorage.setItem(key,JSON.stringify(checked))}catch(e){alert((document.documentElement.lang==='en'?"Progress could not be saved. Export a backup before leaving.":'浏览器无法保存进度，请使用导出功能。'))}};
 checks.forEach(c=>c.addEventListener('change',()=>{checked[c.dataset.id]=c.checked;save();update()}));
 function applyFilter(){let visible=0;for(const c of cards){let match=(filter.value==='all'||c.dataset.phase===filter.value)&&c.textContent.toLowerCase().includes(search.value.trim().toLowerCase());c.hidden=!match;if(match)visible++}document.querySelector('#no-result').style.display=visible?'none':'block';document.querySelector('#shown').textContent=`当前显示 ${visible} 项`;document.querySelectorAll('.chap-nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.toggle('active',b.dataset.phase===filter.value))));}
 search.addEventListener('input',applyFilter);filter.addEventListener('change',applyFilter);document.querySelectorAll('.chap-nav button').forEach(b=>b.addEventListener('click',()=>{filter.value=b.dataset.phase;applyFilter();document.querySelector('#tasks').scrollIntoView({behavior:'auto'})}));
 document.querySelector('#export').addEventListener('click',()=>{let payload={project:data.slug,exported_at:new Date().toISOString(),checked};let blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});let url=URL.createObjectURL(blob);let a=document.createElement('a');a.href=url;a.download=data.slug+'-progress.json';a.click();URL.revokeObjectURL(url)});
 document.querySelector('#import').addEventListener('click',()=>document.querySelector('#upload').click());document.querySelector('#upload').addEventListener('change',async e=>{let file=e.target.files[0];if(!file)return;try{if(file.size>1e6)throw Error((document.documentElement.lang==='en'?"File exceeds 1 MB.":'文件过大'));let input=JSON.parse(await file.text());if(input.project!==data.slug||typeof input.checked!=='object'||!input.checked)throw Error((document.documentElement.lang==='en'?"Select a backup for this guide.":'项目不匹配'));const known=new Set(checks.map(c=>c.dataset.id));checked={};for(const [k,v] of Object.entries(input.checked)){if(known.has(k)&&typeof v==='boolean')checked[k]=v}save();update();alert((document.documentElement.lang==='en'?"Progress imported.":'进度已导入'))}catch(err){alert(document.documentElement.lang==='en'?'Import failed. '+(err instanceof SyntaxError?'Select a valid JSON backup.':err.message):'导入失败：'+err.message)}e.target.value=''});
 document.querySelector('#print').addEventListener('click',()=>window.print());
 const calc=document.querySelector('#calc');
  calc.innerHTML='<h2>Offer税前年现金拆分 · 本地计算</h2><p class="note">固定月薪和发薪月数只有在确属保证支付时才计入保底。可变奖金与股票单独列示。默认金额为0，请填写书面确认的真实数据；所有输入仅在本机计算，不上传。</p><div class="tool-grid"><label>固定税前月薪（元）<input id="month" type="number" value="0" min="0" step="1000"></label><label>保证发薪月数<input id="months" type="number" value="12" min="0" max="24" step="1"></label><label>保证年度奖金（元）<input id="guaranteed" type="number" value="0" min="0" step="1000"></label><label>稳定年度现金补贴（元）<input id="allowance" type="number" value="0" min="0" step="1000"></label><label>浮动年度奖金预估（元）<input id="variable" type="number" value="0" min="0" step="1000"></label><label>一次性签字费（元）<input id="signon" type="number" value="0" min="0" step="1000"></label></div><p class="output" id="calc-result" role="status"></p><p class="note">签字费如果有返还条件或尚未确定，需要单独确认；税后收入、期权流动性、社保和不同年度归属不在此算术示范范围内。</p>';
  function show(){let get=id=>{let n=Number(calc.querySelector('#'+id).value);return Number.isFinite(n)&&n>=0?n:0};let fixed=get('month')*get('months')+get('guaranteed')+get('allowance'),fmt=n=>Math.round(n).toLocaleString('zh-CN');calc.querySelector('#calc-result').textContent=`持续年度保底税前现金：¥${fmt(fixed)}\n首年如签字费符合兑现条件：¥${fmt(fixed+get('signon'))}\n另有非保证浮动奖金预估：¥${fmt(get('variable'))}（不计入保底）`}
  calc.querySelectorAll('input').forEach(i=>i.addEventListener('input',show));show();
 update();applyFilter();
})();


/* Navigation, local language preference and public links. Personal inputs never enter a link. */
(() => {
  const init = () => {
    const by = id => document.getElementById(id);
    const all = sel => Array.from(document.querySelectorAll(sel));
    const root = document.documentElement;
    const prefs = 'freekit.career.language';
    const params = new URLSearchParams(location.search);
    let preferred = params.get('lang');
    if (!['en','zh','zh-CN'].includes(preferred)) {
      try { preferred = localStorage.getItem(prefs); } catch {}
    }
    let english = preferred === 'en' || (!preferred && !/^zh/i.test(navigator.language || 'zh'));
    const t = (zh,en) => english ? en : zh;
    const locale = by('locale');
    const canonical = document.querySelector('link[rel="canonical"]').href;
    const title = document.title;
    const summary = document.querySelector('meta[name=description]');
    const abstract = summary.content;
    const menu = by('quick-menu'), toggle = by('show-menu');
    const close = () => { toggle.setAttribute('aria-expanded','false'); menu.hidden=true; };
    toggle.onclick = () => {
      if (!menu.hidden) return close();
      menu.hidden=false;
      toggle.setAttribute('aria-expanded','true');
    };
    document.addEventListener('click', e => { if (!toggle.contains(e.target)) close(); });
    document.addEventListener('keydown', e => {
      if (e.key==='Escape' && !menu.hidden) { close(); toggle.focus(); }
    });
    by('mast').addEventListener('focusout', e => { if (!by('mast').contains(e.relatedTarget)) close(); });
    const back = by('return-link');
    const setBack = () => { back.hidden = scrollY < window.innerHeight; };
    setBack();
    addEventListener('scroll', setBack, {passive:true});
    const handle=by('copy-handle'), copyLabel=handle.querySelector('[data-en]');
    const notice=by('copied');
    let timer;
    function clearCopyFeedback(){
      clearTimeout(timer);
      if(copyLabel.hasAttribute('data-zh')) copyLabel.textContent=t(copyLabel.dataset.zh,copyLabel.dataset.en);
      notice.textContent='';
    }
    const copy = async (value, message, button) => {
      if(button.hasAttribute('aria-busy')) return;
      clearCopyFeedback();
      button.setAttribute('aria-busy','true');
      const waiting=setTimeout(()=>{ notice.textContent=t('正在复制…','Copying…'); },200);
      try {
        await navigator.clipboard.writeText(value);
        notice.textContent=message();
        if(button===handle) copyLabel.textContent=t('已复制 AIPMAndy','Copied AIPMAndy');
      } catch {
        notice.textContent='';
        if(button===handle) copyLabel.textContent=t('手动复制 AIPMAndy','Select AIPMAndy');
        by('manual-text').value=value;
        by('manual').showModal();
        by('manual-text').focus();
        by('manual-text').select();
      } finally {
        clearTimeout(waiting);
        button.removeAttribute('aria-busy');
        clearTimeout(timer);
        timer=setTimeout(clearCopyFeedback,2600);
      }
    };
    by('manual-close').onclick = () => by('manual').close();
    handle.onclick=()=>copy('AIPMAndy',()=>t('已复制微信号 AIPMAndy','Copied WeChat ID AIPMAndy'),handle);
    const choices = all('#lead [data-choice]');
    const pick = params.get('topic');
    let active = choices.findIndex(b=>b.dataset.choice===pick);
    if (active<0) active=Math.max(0,choices.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    by('public-link').onclick = () => {
      const url = new URL(canonical);
      if (choices.length) url.searchParams.set('topic',choices[active].dataset.choice);
      url.searchParams.set('lang',t('zh','en'));
      copy(url.href, ()=>t('已复制公开链接，不含个人记录','Public link copied. Your records stay private.'),by('public-link'));
    };
    let refreshPractice;
    // Drafts are never persisted. Only the public exercise and language may enter a link.
    function mountPractice(config) {
      const box=by('practice-note'), fields=[by('note-left'),by('note-right')];
      const labels=fields.map(el=>by(el.id+'-label'));
      const drafts=new Map(), question=by('note-question'), when=by('note-window');
      const money=config.mode==='quote'?[by('rate0'),by('rate1')]:config.mode==='compare'?[by('gross0'),by('gross1')]:[];
      const topic=()=>choices.length?choices[active].dataset.choice:Object.keys(config.cases)[0];
      const referred=params.get('from')==='exercise';
      const invalidTopic=pick!==null && !choices.some(item=>item.dataset.choice===pick);
      const eventName='freekit:practice';
      const source=referred&&!invalidTopic?'exercise':document.referrer?'referral':'direct';
      function signal(action) {
        window.dispatchEvent(new CustomEvent(eventName,{detail:{guide:config.site,action,source}}));
      }
      let current='',ready=false,numberError=null;
      const complete=new Set();
      const result=by('note-preview'), feedback=by('practice-feedback'), response=by('note-response');
      const output=(a,b)=>{
        const text=(z,e)=>t(z,e).replace(/\{([ab])\}/g,(_,key)=>key==='a'?a:b);
        if (money.length) {
          numberError=money.find(el=>el.value.trim()===''||!el.validity.valid);
          if (numberError) return t('请先在上面补齐两项有效数字。','Check both numbers in the calculator above.');
          return t('税前保证年现金（人民币）','Guaranteed annual cash (CNY)')+'\n'+
            money[0].value+' → '+money[1].value+'  ('+by('difference').textContent.trim()+')\n\n'+
            text('待确认的待遇\n{a}\n\n接受前先核实\n{b}','Unconfirmed term\n{a}\n\nBefore accepting\n{b}');
        }
        return labels[0].textContent+'\n'+a+'\n\n'+labels[1].textContent+'\n'+b;
      };
      function draw(){
        const values=fields.map((el,j)=>el.value.trim()||'〔'+labels[j].textContent+'〕');
        const draft=output(...values);
        const example=money.length&&!numberError&&money.every(el=>el.valueAsNumber===Number(el.defaultValue));
        const sampleLabel=config.mode==='quote'?'Example figures':t('示例金额','Example figures');
        result.textContent=(example?'['+sampleLabel+']\n\n':'')+draft;
        result.lang=config.mode==='quote'&&!numberError?'en':root.lang;
        ready=!numberError&&fields.every(el=>el.value.trim());
        by('note-state').textContent=example?t('示例金额','Example'):ready?t('已填好','Ready'):t('预览','Preview');
        if(ready&&box.open&&!complete.has(current)){
          complete.add(current);signal('draft_ready');
        }
      }
      function sync(){
        const next=topic(), recipe=config.cases[next];
        if(current!==next){
          if(current)drafts.set(current,fields.map(el=>el.value));
          current=next;
          fields.forEach((el,j)=>{el.value=drafts.get(next)?.[j]||'';el.removeAttribute('aria-invalid');});
        }
        by('practice-label').textContent=t(config.mode==='compare'?'整理'+recipe[0][0]:'写一份'+recipe[0][0],recipe[0][1]+' · Draft your own');
        by('practice-hint').textContent=t(...config.purpose);
        by('note-title').textContent=t(...recipe[0]);
        labels.forEach((el,j)=>el.textContent=t(...recipe[j+1]));
        by('note-consult-title').textContent=t('需要反馈？了解','Explore ')+t(...config.service[0]);
        by('note-scope').textContent=t(...config.service[1]);
        feedback.textContent=response.textContent='';
        if(referred){
          const welcome=by('practice-arrival');
          welcome.hidden=false;
          welcome.textContent=invalidTopic?t('原主题已变更，已打开默认练习。可在上方重新选择。','That topic has changed. This is the default exercise. You can choose another one above.'):t('你收到的是空白练习。填入自己的内容，即可复制或下载。','You’ve opened a blank exercise. Add your own details to copy or save a draft.');
        }
        draw();
      }

      const service=by('note-service');
      service.href='https://metaver.vip/services#'+config.target;
      service.addEventListener('click',()=>signal('service_open'));
      box.addEventListener('toggle',()=>{if(box.open)signal('exercise_open');});
      fields.concat(money).forEach(el=>el.addEventListener('input',()=>{
        if(fields.includes(el)&&el.value.trim())el.removeAttribute('aria-invalid');
        feedback.textContent='';
        draw();
      }));
      by('clear-cash')?.addEventListener('click',()=>queueMicrotask(draw));
      function validate(){
        draw();
        fields.forEach(el=>el.setAttribute('aria-invalid',String(!el.value.trim())));
        const missing=fields.find(el=>!el.value.trim());
        if(!ready){
          feedback.textContent=numberError?result.textContent:t('请补齐两项内容后再带走成稿。','Fill in both fields before copying or saving.');
          (numberError||missing).focus();
        }
        return ready;
      }
      async function take(id,value,message,action,area=feedback){
        const button=by(id);
        if(button.hasAttribute('aria-busy'))return;
        area.textContent=t('正在复制…','Copying…');
        await copy(value,()=>message,button);
        if(by('manual').open){
          area.textContent=t('自动复制未获允许，请在弹窗中手动复制。','Clipboard unavailable. Select and copy the text manually.');
        }else{
          area.textContent=message;signal(action);
        }
      }
      by('note-copy').onclick=()=>{if(validate())take('note-copy',result.textContent,t('成稿已复制，可粘贴后再编辑。','Draft copied. You can edit it after pasting.'),'draft_copied');};
      by('note-save').onclick=()=>{
        if(!validate())return;
        try{
          const a=document.createElement('a');
          a.href=URL.createObjectURL(new Blob([result.textContent+'\n'],{type:'text/plain;charset=utf-8'}));
          a.download=config.site+'-'+current+'.txt';
          document.body.append(a);a.click();a.remove();
          setTimeout(()=>URL.revokeObjectURL(a.href),30000);
          feedback.textContent=t('已请求下载。若未保存，请复制成稿。','Download requested. You can copy the draft if it doesn’t save.');
          signal('download_requested');
        }catch{feedback.textContent=t('此处无法下载，请复制成稿。','Download unavailable. Copy the draft instead.');}
      };
      by('note-share').onclick=()=>{
        const url=new URL(canonical);
        if(choices.length)url.searchParams.set('topic',current);
        url.searchParams.set('lang',t('zh','en'));
        url.searchParams.set('from','exercise');url.hash='practice-note';
        take('note-share',url.href,t('已复制空白练习链接，不含填写内容。','Blank exercise link copied. Your entries stay private.'),'blank_link_copied');
      };
      by('note-consult').addEventListener('toggle',e=>{if(e.target.open)signal('coaching_details');});
      by('note-id').onclick=()=>take('note-id','AIPMAndy',t('已复制微信号 AIPMAndy。','Copied WeChat ID AIPMAndy.'),'wechat_copied',response);
      [question,when].forEach(el=>el.addEventListener('input',()=>{el.removeAttribute('aria-invalid');response.textContent='';}));
      by('note-pitch').onclick=()=>{
        const empty=[question,when].find(el=>!el.value.trim());
        if(empty){
          response.textContent=empty===question?t('请写下想请教的具体问题。','Please add your question.'):t('请选择期望时间。','Choose a timeframe.');
          empty.setAttribute('aria-invalid','true');empty.focus();return;
        }
        const pitch=t('Andy 你好，我想了解','Hi Andy, I’m interested in ')+t(...config.service[0])+t('。','. ')+
          '\n'+question.value.trim()+'\n'+t('期望时间为','Preferred timing is ')+when.selectedOptions[0].textContent+
          '\n'+t('请介绍服务方式、费用和可约时间。','Could you share the format, fee and availability?');
        take('note-pitch',pitch,t('已复制，尚未发送。可自行粘贴到微信。','Copied, not sent. Paste into WeChat if you wish.'),'inquiry_copied',response);
      };
      if(location.hash==='#practice-note')box.open=true;
      return sync;
    }

    function choose(n) {
      active=(n + choices.length) % choices.length;
      choices.forEach((b,i) => b.setAttribute('aria-pressed', String(i===active)));
      all('#lead [data-panel]').forEach((p,i) => {p.hidden=i!==active;});
      update();
      refreshPractice?.();
    }
    choices.forEach((b,i) => b.addEventListener('click', () => choose(i)));
    const change = node => node.dispatchEvent(new Event('change',{bubbles:true}));
    const resetSearch = node => { node.value=''; node.dispatchEvent(new Event('input',{bubbles:true})); };
    by('clear-query').onclick=()=>{const field=by('search');resetSearch(field);field.focus();};

    const gross=[by('gross0'),by('gross1')];
    const notes=gross.map(el=>{
      const note=document.createElement('p');
      note.className='field-note';
      note.id=el.id+'-error';
      note.hidden=true;
      el.closest('label').after(note);
      return note;
    });
    function update(){
      const names=[t('现在的年薪','Current pay'),t('新工作的年薪','New pay')];
      const empty=gross.every(el=>!el.value && !el.validity.badInput);
      let valid=!empty;
      gross.forEach((el,i)=>{
        const note=notes[i];
        const wrong=!empty && (!el.value || !el.validity.valid);
        note.hidden=!wrong;
        if(wrong){
          valid=false;
          note.textContent=names[i]+t('需填 0 至 1,000,000,000 的数字。',' must be a number from 0 to 1,000,000,000.');
          el.setAttribute('aria-invalid','true');
          el.setAttribute('aria-describedby',note.id);
        }else{
          note.textContent='';
          el.removeAttribute('aria-invalid');
          el.removeAttribute('aria-describedby');
        }
      });
      const [a,b]=gross.map(n=>n.valueAsNumber);
      const delta=Math.round((b-a)*100)/100;
      const formatted=Math.abs(delta).toLocaleString(t('zh-CN','en-US'),{maximumFractionDigits:2});
      by('difference').textContent=valid ? (delta>0?'+':delta<0?'−':'')+'¥'+formatted : empty ? t('请填写两份年薪','Enter both salaries') : t('请核对金额','Check amounts');
      by('difference').classList.toggle('compact',!valid || formatted.length>11);
      by('difference').classList.toggle('loss',valid && delta<0);
      gross.forEach((n,i)=>{by('fill'+i).style.width=(valid && Math.max(a,b)>0?100*n.valueAsNumber/Math.max(a,b):0)+'%';});
    }
    gross.forEach(el=>el.addEventListener('input',update));
    by('clear-cash').onclick=()=>{
      gross.forEach(el=>el.value='');
      gross[0].focus();
      update();
    };


    // Localize the original tools while preserving form values, native listeners and saved data.
    const strings = {
    "求职、职业发展及 AI 应用等相关咨询，可自愿联系微信": "For optional career or AI coaching, contact Andy on WeChat",
    "Andy个人官网 ↗": "Andy’s site ↗",
    "。免费攻略可独立使用，咨询不承诺录用或涨薪结果。勿在公开Issue发布个人工资、合同或公司机密。": ". The guide is free. Coaching cannot guarantee an offer or a raise. Keep salary, contract and company details out of public issues.",
    "全部": "All",
    "全部章节": "All chapters",
    "复制微信号": "Copy WeChat ID",
    "微信": "WeChat",
    "微信 AIPMAndy": "WeChat AIPMAndy",
    "微信 AIPMAndy · 复制": "WeChat AIPMAndy · Copy",
    "个人官网": "Personal site",
    "公司官网": "Company site",
    "星觉科技官网": "Company site",
    "个人网站": "Personal site",
    "作者官网": "About Andy",
    "个人网站 ↗": "Personal site ↗",
    "GitHub 项目 ↗": "GitHub ↗",
    "咨询与陪跑 ↗": "Coaching ↗",
    "AI酋长Andy": "Andy",
    "导出进度": "Export",
    "导入进度": "Import",
    "打印": "Print",
    "完成凭证": "Evidence",
    "完成凭证：": "Evidence",
    "具体怎么做": "Action",
    "卡住怎么办": "If you get stuck",
    "受阻怎么办": "If you get stuck",
    "阅读本章完整攻略 ↗": "Read this chapter in Chinese ↗",
    "搜索任务": "Search tasks",
    "搜索任务、行动或困难": "Search tasks",
    "筛选章节": "Filter by chapter",
    "章节筛选": "Filter by chapter",
    "行动卡": "Task cards",
    "辅助决策工具": "Decision tools",
    "没有符合条件的任务，换个关键词试试。": "No matching tasks. Try another keyword.",
    "重置筛选": "Clear filters",
    "电影": "Films",
    "书籍": "Books",
    "电视剧": "Series",
    "纪录片": "Documentaries",
    "关闭详情": "Close details",
    "♡ 加入收藏": "♡ Save",
    "♥ 已收藏": "♥ Saved",
    "♥ 取消收藏": "♥ Unsave",
    "○ 标记已完成": "○ Mark done",
    "✓ 取消完成": "✓ Undo",
    "✓ 已完成": "✓ Done",
    "全部作品": "All titles",
    "联系 Andy": "Contact Andy",
    "完整攻略": "Full guide",
    "打开模板 ↗": "Open template ↗",
    "入门": "Beginner",
    "进阶": "Intermediate",
    "挑战": "Advanced",
    "管理": "Management",
    "面试": "Interviews",
    "跳槽": "Switch jobs",
    "谈薪": "Negotiation",
    "晋升": "Promotion",
    "保证发薪月数": "Guaranteed pay periods",
    "复制话术": "Copy script",
    "关闭": "Close",
    "深色模式": "Dark mode",
    "浅色模式": "Light mode",
    "最后整理：2026-10-12。薪酬和职位的法律、商业与个案限制须自行核对。": "Updated 12 October 2026. Check the terms and rules for your own situation.",
    "知道自己应该卖什么": "Choose a service",
    "知道第一单怎么成交": "Win a first order",
    "知道什么时候该停下来": "Know when to pause",
    "明确卖什么": "Define your service",
    "准备成交材料": "Prepare your pitch",
    "接触真实客户": "Speak to potential clients",
    "报价、交付或复盘": "Quote, deliver or review",
    "每天具体做什么": "Daily steps",
    "已经有技能，但不知道怎样卖到海外": "Have a skill you want to offer overseas?",
    "个人网站与微信": "Website and WeChat",
    "当前条件下没有任务，可重置筛选查看全部任务。": "No matches. Clear filters to see all tasks.",
    "下载原始异常记录": "Download original records",
    "确认替换旧记录": "Confirm replacement",
    "手动标记岗位当前阶段，系统保存你曾达到的最高阶段，粗略展示各环节推进情况。": "Update each application by hand. The tracker remembers the furthest stage you reached.",
    "以你手动标记的「曾到达最高阶段」统计；它假定流程逐级推进，跳步会高估中间阶段，不能算真实转化率。": "Counts assume you went through each earlier stage. Skipping steps can overstate intermediate totals.",
    "第1周期初可动用现金（元）": "Cash at the start of week 1 (CNY)",
    "导出我填的13周CSV ↓": "Export my 13 weeks (CSV) ↓",
    "📅 13周真实现金流表": "13-week cash flow",
    "成果证据台账": "Evidence log",
    "升职加薪一页纸": "One-page promotion case",
    "面试案例卡": "Interview story cards",
    "Offer 对比决策表": "Offer comparison",
    "轻量开始": "A quick start",
    "长期积累": "Long-term practice",
    "微信 AIPMAndy ↗": "WeChat AIPMAndy ↗",
    "20条岗位定价表": "Compare 20 roles",
    "STAR成果故事": "STAR examples",
    "晋升沟通话术": "Promotion script",
    "谈薪话术": "Salary script",
    "Offer核对清单": "Offer checklist",
    "5行结果周报": "Five-line weekly update",
    "Offer税前年现金拆分 · 本地计算": "Break down one offer",
    "固定税前月薪（元）": "Monthly base (CNY)",
    "保证年度奖金（元）": "Guaranteed bonus (CNY)",
    "稳定年度现金补贴（元）": "Annual allowances (CNY)",
    "浮动年度奖金预估（元）": "Variable bonus (CNY)",
    "一次性签字费（元）": "Signing bonus (CNY)",
    "固定月薪和发薪月数只有在确属保证支付时才计入保底。可变奖金与股票单独列示。默认金额为0，请填写书面确认的真实数据；所有输入仅在本机计算，不上传。": "Use guaranteed pay confirmed in writing. Keep variable bonuses and equity separate. These figures stay on this device.",
    "签字费如果有返还条件或尚未确定，需要单独确认；税后收入、期权流动性、社保和不同年度归属不在此算术示范范围内。": "Check the conditions for keeping your signing bonus. This estimate excludes tax, equity liquidity, social insurance and vesting schedules.",
    "三分钟判断现在该不该跳": "Should you move?",
    "00 三分钟判断现在该不该跳": "00 Should you move?",
    "00 · 三分钟判断现在该不该跳": "00 · Should you move?",
    "岗位定位与市场薪酬调查": "Market rates",
    "01 岗位定位与市场薪酬调查": "01 Market rates",
    "01 · 岗位定位与市场薪酬调查": "01 · Market rates",
    "简历：用证据争取面试机会": "Résumé evidence",
    "02 简历：用证据争取面试机会": "02 Résumé evidence",
    "02 · 简历：用证据争取面试机会": "02 · Résumé evidence",
    "投递、内推与求职漏斗": "Applications and referrals",
    "03 投递、内推与求职漏斗": "03 Applications and referrals",
    "03 · 投递、内推与求职漏斗": "03 · Applications and referrals",
    "面试：从复述经历到业务决策": "Interviews",
    "04 面试：从复述经历到业务决策": "04 Interviews",
    "04 · 面试：从复述经历到业务决策": "04 · Interviews",
    "谈薪：用完整报价和证据谈判": "Negotiation",
    "05 谈薪：用完整报价和证据谈判": "05 Negotiation",
    "05 · 谈薪：用完整报价和证据谈判": "05 · Negotiation",
    "比较Offer：现金、确定性与风险": "Compare offers",
    "06 比较Offer：现金、确定性与风险": "06 Compare offers",
    "06 · 比较Offer：现金、确定性与风险": "06 · Compare offers",
    "离职交接与新工作90天": "Handover and onboarding",
    "07 离职交接与新工作90天": "07 Handover and onboarding",
    "07 · 离职交接与新工作90天": "07 · Handover and onboarding",
    "30天求职冲刺计划": "30-day sprint",
    "08 30天求职冲刺计划": "08 30-day sprint",
    "08 · 30天求职冲刺计划": "08 · 30-day sprint",
    "复杂情况：失业、转行、空窗期与风险": "Gaps and career changes",
    "09 复杂情况：失业、转行、空窗期与风险": "09 Gaps and career changes",
    "09 · 复杂情况：失业、转行、空窗期与风险": "09 · Gaps and career changes",
    "写清跳槽主目标": "Set your main reason for moving",
    "算出真实最低可接受价": "Find your minimum acceptable pay",
    "检查家庭风险缓冲": "Check household reserves",
    "确认离职约束": "Review exit constraints",
    "制定求职节奏": "Schedule your search",
    "确定目标岗位集合": "Define target roles",
    "采集30个真实岗位": "Collect 30 live job postings",
    "做薪酬分层比较": "Compare compensation by level",
    "明确自己的议价筹码": "Identify your leverage",
    "算清机会成本": "Estimate opportunity cost",
    "拆出JD关键词": "Extract job keywords",
    "重写经历为结果句": "Rewrite duties as outcomes",
    "制作两版简历": "Prepare two résumés",
    "做一次招聘方视角检查": "Review as a recruiter",
    "整理作品集": "Prepare your portfolio",
    "建立30个岗位跟踪表": "Track 30 openings",
    "把岗位分三级": "Group openings into three tiers",
    "写有事实的内推请求": "Write an evidence-based referral request",
    "每周复盘漏斗": "Review your pipeline weekly",
    "防止求职诈骗": "Watch for job scams",
    "准备8个STAR故事": "Prepare eight STAR stories",
    "准备岗位专业题": "Practise technical questions",
    "执行两次模拟面试": "Run two mock interviews",
    "面试中问关键问题": "Ask key questions",
    "面后24小时复盘": "Review within 24 hours",
    "统一报酬口径": "Compare pay on the same basis",
    "设置三档目标价": "Set three pay targets",
    "准备谈薪脚本": "Prepare a negotiation script",
    "谈非现金条款": "Negotiate non-cash terms",
    "所有关键内容留痕": "Record key commitments",
    "计算年度保底现金": "Calculate guaranteed pay",
    "拆开股票与期权": "Separate stock and options",
    "计算隐性成本": "Estimate hidden costs",
    "给Offer风险打分": "Rate offer risk",
    "保留可撤回的决策步骤": "Keep your options open",
    "确认新岗位真实录用流程": "Verify the hiring steps",
    "制定合法合规交接清单": "Plan your handover",
    "准备新岗位前30天计划": "Plan the first month",
    "在第30天核对试用期标准": "Review probation criteria on day 30",
    "在第90天回看真实收益": "Assess actual gains on day 90",
    "第1周：打底": "Week 1 · Prepare",
    "第2周：上线验证": "Week 2 · Test the market",
    "第3周：面试迭代": "Week 3 · Refine interviews",
    "第4周：补缺与报价": "Week 4 · Fill gaps and negotiate",
    "周末审查机会成本": "Review opportunity cost",
    "有空窗期：实话解释": "Explain a career gap honestly",
    "转行：解释可迁移能力": "Show transferable skills",
    "35岁以上：主打结果与适配": "Over 35 · Focus on fit and results",
    "在职保密求职": "Keep your search private",
    "若遭遇疑似虚假招聘": "Respond to a suspicious posting",
    "只选一个最高优先目标：现金收入、成长空间、管理职级、城市、稳定性或工作强度。": "Pick one priority among cash, growth, level, location, stability and workload.",
    "排序前三的目标与不可接受底线。": "Your top three goals in order, plus deal-breakers.",
    "目标矛盾时确定哪个必须满足，哪个可以牺牲。": "Decide which need is essential and which can give.",
    "填当前固定年现金、确定奖金、可变奖金、福利差异与生活成本，分别列“保底”和“可能获得”。": "Separate guaranteed and potential cash. Include bonuses, benefits and changes in living costs.",
    "一张同口径年度报酬表。": "A comparable annual pay table.",
    "历史奖金不保证未来发放，单独标注。": "Keep past bonuses separate from guaranteed future pay.",
    "估算未来3~6个月必要支出与是否能承担试用期风险；不要把未来奖金当现有现金。": "Estimate essential expenses for three to six months. Consider probation risk without counting future bonuses as cash on hand.",
    "风险缓冲表与最差情景。": "A reserve estimate and a worst case.",
    "现金不足时优先在职找工作，不主动裸辞。": "If reserves are low, prioritise a search while employed.",
    "查看自己的劳动合同、保密义务、合法适用的竞业限制、未归属股权和奖金约定。": "Review your contract, confidentiality obligations, applicable restrictions, unvested equity and bonus terms.",
    "需向HR/合规或专业人士核实的条目清单。": "Questions for HR, compliance or a qualified professional.",
    "条款有争议时咨询专业人士，不凭网上模板断言有效性。": "Seek professional advice on disputed terms.",
    "每周固定市场研究、岗位匹配、投递、联系、面试复盘四类时间块。": "Block time each week for research, matching roles, applications, conversations and interview reviews.",
    "一份未来四周日程计划。": "A four-week calendar.",
    "工作繁忙就压缩投递量，保证岗位质量。": "Reduce volume to protect the quality of applications.",
    "根据已有经验列3类目标岗位，并写各自“可验证的竞争优势”。": "Choose three types of role and name a verifiable advantage for each.",
    "目标岗位表：主攻、探索、舍弃。": "A shortlist split into target, explore and pass.",
    "跨度太大就先锁定有60%以上技能可迁移的方向。": "Start with roles where most of your skills transfer.",
    "记录发布日期、城市、企业、职责、级别、薪资口径、来源链接和岗位是否仍在招。": "Record date, city, employer, responsibilities, level, pay basis, source and whether hiring is active.",
    "30行岗位研究CSV。": "A CSV with 30 roles.",
    "遇到无薪资信息标未知，不自行猜测补值。": "Mark missing salary data as unknown.",
    "把同城同岗位同职级同公司类型的样本放一起；区分标注薪资和最终实际报价。": "Group roles by city, function, level and employer type. Distinguish advertised pay from actual offers.",
    "三个可比岗位群和薪资分布区间。": "Three comparable groups and their pay ranges.",
    "样本不足十个时注明低置信度，用真实面试补充。": "Flag samples under ten as weak and add interview evidence.",
    "列出3项有量化证据的优势：稀缺技能、业务业绩或可复制项目经验。": "Identify three strengths backed by results, scarce skills or transferable experience.",
    "一页“能力→业务价值→证据”表。": "A one-page list of strengths, business value and evidence.",
    "缺量化数字可用有出处的过程性指标。": "Use observable process measures with sources.",
    "比较岗位增加的工时、通勤、城市成本、稳定性、技能增量，不只看月薪。": "Compare hours, commute, local costs, stability and learning potential.",
    "一张机会成本对照表。": "An opportunity cost comparison.",
    "信息不足则进入面试验证而不是直接过滤。": "Use interviews to clarify unknowns.",
    "对五份最想投的JD提取技能、行业、结果、协作和技术栈，把必须项优先展示。": "Extract skills, domain, outcomes, collaboration and technology requirements from five target jobs.",
    "一张岗位要求映射表。": "A map of requirements and your experience.",
    "技能不具备时不能为了ATS塞进简历。": "Leave skills you lack off the résumé.",
    "每段用“业务问题→本人行动→结果→证据/归因说明”改写，不写空洞职责。": "Describe the business problem, your action, the outcome and what you can attribute to your work.",
    "五条可核验的项目成果句。": "Five verifiable statements about results.",
    "没有可披露数字就用范围、比例或已获授权的事实。": "Use permitted ranges or proportions if exact figures are confidential.",
    "为两个相近岗位调整摘要、关键词和案例顺序，不同时维护十个版本。": "Tailor the summary, keywords and example order to two related roles.",
    "两份PDF和一份修改记录。": "Two PDFs and a revision log.",
    "版本混乱就保留单一事实库，所有版本从事实库引用。": "Maintain one source of facts across versions.",
    "用30秒回答“应聘什么、最强证据是什么、是否满足硬条件”；检查日期逻辑。": "Check whether a reader can identify your goal, strongest evidence and fit in 30 seconds.",
    "简历勘误清单，零日期矛盾。": "Corrections with all dates reconciled.",
    "请两位同行帮看并删除所有个人敏感信息后分享。": "Ask two peers for feedback after removing sensitive data.",
    "为有项目展示需求的岗位做3个项目卡：问题、设计、本人职责、真实结果、复盘。": "Summarise three projects with the problem, approach, your contribution and results.",
    "匿名作品集链接或PDF。": "An anonymised portfolio link or PDF.",
    "涉及保密项目时展示思路方法，不上传公司素材。": "Show your methods without uploading confidential work.",
    "记录岗位来源、投递日期、状态、下一步、联系人、反馈与截止日期。": "Track source, application date, status, next step, contact and feedback.",
    "30行无重复投递记录。": "Thirty distinct application records.",
    "无法确认状态时标未回复，不标失败。": "Mark unanswered applications as awaiting a reply.",
    "按技能匹配、薪酬空间、公司可信度、发展路径分A/B/C，优先投A类。": "Rank roles by fit, pay potential, credibility and growth.",
    "10个A类目标岗位。": "Ten top-priority roles.",
    "只有少量A类时接受高潜力B类，但记下不足。": "Consider strong second choices without relaxing your essential criteria.",
    "给前同事发一段≤120字请求：目标岗位、匹配点、简历链接、是否方便；不要求对方背书不熟悉的经历。": "Draft a short referral request that names the role, relevant evidence and a specific ask.",
    "3条经过个性化修改的合法联系记录。": "Three personalised messages for appropriate contacts.",
    "没人内推也能投官网，不花钱购买所谓保录名额。": "Apply through the company site if no referral is available.",
    "按投递→回复→一面→后续面试→Offer分段统计人数或岗位数，分析最薄弱环节。": "Count applications, replies, first interviews, later rounds and offers each week.",
    "每周一张漏斗表和单点修复动作。": "A weekly funnel and one improvement to try.",
    "样本少时不对百分比做确定推断。": "Avoid strong conclusions from small samples.",
    "核对招聘主体、公司官方入口、岗位JD与要求；拒绝支付保录费、泄露验证码或提供无关证件。": "Check the employer, official listing and job requirements before sharing details.",
    "每个高风险岗位的主体核验记录。": "A verification note for each higher-risk vacancy.",
    "有疑点先终止提供资料，使用平台举报或官方渠道核实。": "Stop sharing information if anything looks suspicious and use official reporting channels.",
    "覆盖挑战、增长、降本、冲突、失败、技术决策、跨团队、学习，并注明自己的责任边界。": "Prepare stories about challenges, growth, savings, conflict, failure, technical choices and teamwork.",
    "8张按岗位要求匹配的故事卡。": "Eight STAR examples tied to the role.",
    "没有某类经历就如实说明相近案例和学习计划。": "Be candid about gaps and use the closest real example.",
    "从目标JD各整理5道技能题和3道综合判断题，按事实、分析、行动写答案。": "For each target description, draft five technical and three judgement questions. Link answers to facts.",
    "至少16道题与可信的回答提纲。": "At least 16 questions and grounded outlines.",
    "遇到真实未知问题应说明思路和核验步骤。": "Explain how you would check an unfamiliar answer.",
    "分别做专业面与业务/管理面，录音须征得参与者同意；复盘逻辑和口头表达。": "Practise a technical interview and a business or management interview. Ask before recording others.",
    "两轮评分表和三个修复动作。": "Two scorecards and three improvements.",
    "无人陪练时自己录音，评估结构而不是猜测招聘官意图。": "Record yourself and assess the structure of your answers.",
    "确认岗位目标、汇报线、团队变动、试用期标准、出差强度、预算与未来半年重点。": "Ask about objectives, reporting line, team changes, probation criteria and travel.",
    "每场面试的反向提问记录。": "Your questions and answers for each interview.",
    "招聘方暂时回答不了就标“待确认”。": "Flag unresolved points for follow-up.",
    "区分问到什么、答得怎样、有无客观证据、下一轮要修正什么，不做情绪化自责。": "Within 24 hours, record the questions, your answers, evidence and what to improve.",
    "面试复盘与下一步练习题。": "A review and the next practice question.",
    "若陷入连续低质量面试，暂停一周重做岗位筛选。": "Take a short break to rethink targeting if interviews repeatedly go poorly.",
    "拆分税前固定月薪、发薪月数、保证奖金、浮动奖金、股票归属、补贴与签字费。": "Separate gross base pay, pay periods, guaranteed and variable bonuses, allowances and equity.",
    "报价项清单，注明保底/附条件/估值。": "A list marked guaranteed or conditional.",
    "对“总包”含糊说明逐项追问书面条件。": "Ask for unclear components in writing.",
    "根据可比岗位与最低需求设底线、合理目标、上探区间；三者都写清对应条件。": "Use comparable roles and your needs to set a minimum, a realistic target and a stretch figure.",
    "三档报价及理由。": "Three figures and the reasons behind them.",
    "样本不足时用当前收入、机会成本和岗位价值审慎推算。": "Use current pay and opportunity costs as additional reference points.",
    "先表达岗位兴趣与贡献证据，再请求完整书面方案，最后谈可调整的现金或其他条件。": "Express interest and describe your results. Ask for written terms before making a specific request.",
    "一段90秒谈薪稿与两种回应。": "A 90-second pitch and two possible responses.",
    "对方强硬时保持职业性，评估整体选择而非无限纠缠。": "Stay professional and consider the whole package.",
    "如果固定现金空间有限，问签字费、奖金保障、级别、晋升复核、弹性、远程与休假政策。": "If base pay is constrained, discuss a signing bonus, guaranteed bonus, level or working arrangements.",
    "明确哪些是书面承诺哪些只是口头沟通。": "A distinction between written terms and verbal promises.",
    "无法写入合同的承诺按不确定因素处理。": "Treat unwritten commitments as uncertain.",
    "在HR允许的沟通渠道，用书面确认薪酬构成、奖金条件、股票归属、入职日和试用期。": "Confirm pay components, bonus rules and key conditions in writing through an approved channel.",
    "可供本人核查的书面确认。": "A written record you can check.",
    "涉及敏感信息保存于私人安全位置，不上传GitHub。": "Keep sensitive information in a secure private location.",
    "月固定×发薪月数＋明确保证的奖金＋稳定补贴；一次性签字费单列，税前同口径。": "Multiply base by guaranteed pay periods. Add guaranteed bonuses and recurring allowances. Separate one-off amounts.",
    "两家公司同口径的保底现金比较。": "Guaranteed annual cash for both employers on the same basis.",
    "“看表现发”一律单列未保证项。": "List performance-dependent amounts separately.",
    "记录授予单位、归属节奏、流动性与行权成本；不把纸面估值算成到账现金。": "Record grant size, vesting schedule, liquidity and exercise costs. Keep paper values separate from cash.",
    "一张股权条款核实清单。": "An equity terms checklist.",
    "未上市且无公开价格时标无法可靠估值。": "Flag the valuation as uncertain when no reliable price exists.",
    "记录通勤时间、住房、差旅、家庭照护、福利差异和潜在机会成本。": "Estimate commuting, housing, travel, care costs, benefit differences and time.",
    "一张年度现金支出与时间成本估算表。": "Annual spending and time estimates.",
    "不确定项用情景范围，不填单一精确值。": "Use scenarios for uncertain inputs.",
    "按岗位真实需求、组织稳定性、汇报关系、试用期、薪酬兑现五维列出证据与红旗。": "Rate the actual need for the role, team stability, reporting line, probation terms and compensation risk.",
    "Offer风险矩阵与待验证事项。": "An offer risk matrix and open questions.",
    "重大事实确认前不要被短时催促推进离职。": "Resolve major uncertainties before committing under time pressure.",
    "核对正式Offer内容、个人法律义务和启动日；不要把邮件沟通当成合同所有事项已经完成。": "Check the formal offer, personal obligations and start date before making a hard-to-reverse decision.",
    "辞职前10项检查表完成记录。": "A completed ten-point pre-resignation check.",
    "流程异常时请求书面澄清，必要时咨询专业人士。": "Request written clarification or professional advice if the process is unusual.",
    "核对录用主体、职位、薪酬、背景调查和入职条件，保存正式书面通知。": "Verify the employing entity, position, pay, background checks and start conditions.",
    "Offer关键条款核对表。": "A list of verified offer terms.",
    "背景核查未完或条件未满足时谨慎做不可逆离职决定。": "Consider outstanding checks and conditions when deciding what to do next.",
    "整理负责事项、关键里程碑、依赖人、文档位置，遵守原单位保密及资料处置规范。": "List responsibilities, milestones, dependencies and document locations in line with employer policy.",
    "经主管认可的交接记录。": "A handover approved by your manager.",
    "保密内容只交接到公司授权系统。": "Keep confidential material in authorised company systems.",
    "围绕业务理解、关键人访谈、首个交付和风险沟通形成轻量计划。": "Plan time to learn the business, meet key people, deliver an initial result and raise risks.",
    "首30天行动清单。": "A checklist for your first 30 days.",
    "不要在未入职前索取对方敏感业务数据。": "Avoid requesting sensitive data before joining.",
    "向主管确认评价指标、反馈频率、支持资源与改进方向。": "Confirm metrics, feedback frequency, support and areas to improve with your manager.",
    "双方确认的评估框架和下次复核日期。": "Agreed assessment criteria and the next review date.",
    "标准模糊时要求书面列举可观察行为。": "Ask for written examples of expected behaviour.",
    "核对实际收入、业务成长、强度和风险是否符合跳槽前预期。": "Compare actual income, development, workload and risk with your original expectations.",
    "90天收益与成本复盘。": "A 90-day review of benefits and costs.",
    "不达标时先求证是阶段性问题还是结构性偏差。": "Check whether a shortfall is temporary or structural.",
    "完成目标岗位、真实薪酬盘点、2版简历与15个高匹配岗位。": "Choose a target, inventory actual pay, prepare two résumé versions and shortlist 15 strong matches.",
    "求职事实库、岗位池与简历v1。": "A fact file, job list and first résumé.",
    "简历没有证据先修简历，不急着狂投。": "Strengthen evidence before increasing volume.",
    "完成第一轮10个精准投递、3个合适的弱关系联络与一次模拟面试。": "Submit ten tailored applications, speak with three relevant contacts and run a mock interview.",
    "投递表、回复情况与模拟评分。": "Application log, replies and practice scores.",
    "投递零反馈时先调岗位匹配与简历。": "Revisit targeting and your résumé if nobody replies.",
    "准备STAR故事与专业题，针对真实问题补齐案例和知识短板。": "Rehearse STAR examples and technical questions. Use real interviews to fill gaps.",
    "至少8张案例卡和每次面试复盘。": "At least eight cases and a review of every interview.",
    "连续失败时识别单点问题，别只加大投递量。": "Identify the recurring problem before increasing volume.",
    "更新岗位池、准备谈薪和Offer对比，在没有Offer时继续复盘漏斗。": "Update your shortlist and prepare for negotiation and offer comparison even if offers are pending.",
    "书面谈薪底线与下一轮行动方案。": "A written minimum and the next round of actions.",
    "仍无面试时回到第1周调整目标，而非把失败归结年龄。": "Revisit your target if you still have no interviews.",
    "记录求职总小时、花费、获得的市场信息、下一周优先级。": "Track hours, spending, market information and next week’s priorities.",
    "每周半小时复盘。": "A weekly 30-minute review.",
    "拖垮现有工作时主动降频。": "Slow the search if your current work is suffering.",
    "用事实说明空窗原因、期间保持的技能、为何现在适合岗位；对不必要的私事保留边界。": "Explain the gap, skills you maintained and why the role fits now.",
    "30秒空窗解释稿，日期与简历一致。": "An honest 30-second answer with dates matching your résumé.",
    "不编造自由职业项目或虚假任职。": "Use only genuine roles and projects.",
    "把旧行业成绩映射成新岗位需要的通用能力，补一个可展示的项目。": "Connect results from your old industry to the new role and create a work sample.",
    "三项迁移能力与一项作品。": "Three transferable skills and one example of work.",
    "硬技能差距明显就先选相邻岗位过渡。": "Try an adjacent role if a technical gap is large.",
    "突出复杂项目判断、经验迁移、管理效率与可持续投入，不做年龄刻板推断。": "Emphasise judgement on complex work, transferable experience, management efficiency and sustainable performance.",
    "三张有结果的资深能力卡。": "Three examples of senior-level results.",
    "遇到不合理年龄限制保留信息，了解合法维权途径。": "Keep records of unreasonable restrictions and check available support.",
    "设置合适的联系时间、使用私人设备与邮箱，不复制前雇主商业秘密或客户资料。": "Arrange suitable contact times. Use a personal device and email. Leave employer information at work.",
    "私人求职资料夹与安全检查表。": "A private search folder and a privacy checklist.",
    "不允许招聘方索取与应聘无关的敏感内容。": "Decline requests for unrelated sensitive information.",
    "验证招聘主体、薪酬条件和办公地址，不转账、不交押金、不共享验证码。": "Verify the hiring entity, salary terms and workplace address. Avoid deposits and money transfers.",
    "风险事实记录及必要的举报路径。": "A factual record and relevant reporting channels.",
    "暂停互动，通过官方招聘渠道或相关主管部门核实。": "Pause contact and verify through an official hiring channel."
};
    const original = new WeakMap();
    function lookup(s) {
      if (Object.prototype.hasOwnProperty.call(strings,s)) return strings[s];

      return s
        .replace(/^更新 (.+) 的状态$/, 'Update the stage for $1')
        .replace(/^删除记录 (.+)$/, 'Remove record for $1')
        .replace(/^(\d+ \/ \d+) 个结果$/, '$1 results')
        .replace(/^证据累计 (\d+) \/ 24；当前证据最少：(.+)。这是自评.*$/,(_,score,names)=>score+' / 24 points. Practise '+names.split('、').map(n=>strings[n]).join(' and ')+'. This is a self-assessment, not a promotion prediction.')
        .replace(/^持续年度保底税前现金：(.+)\n首年如签字费符合兑现条件：(.+)\n另有非保证浮动奖金预估：(.+)（不计入保底）$/,'Guaranteed annual gross pay $1\nFirst year with eligible signing bonus $2\nAdditional variable bonus $3')
        .replace(/^显示 (\d+) 项 · 总计 (\d+) 项$/, 'Showing $1 of $2 tasks')
        .replace(/^已完成 (\d+) \/ (\d+) 项$/, '$1 of $2 done')
        .replace(/^当前显示\s*(\d+) 项$/, '$1 shown')
        .replace(/^(\d+)项$/, '$1 tasks')
        .replace(/^第(\d+)周$/, 'Week $1')
        .replace(/^(\d+(?:\.\d+)?)个月$/, '$1 months')
        .replace(/^约 ([\d,]+) 元$/, 'About ¥$1')
        .replace(/^(\d+ \/ \d+) 天$/, '$1 days')
        .replace(/^(\d+) 薪$/, '$1 months')
        .replace(/^找到 (\d+) \/ (\d+) 部 \/ 本作品$/, '$1 of $2 titles')
        .replace(/^第(\d+)章 · (.*?) · (\d+\/\d+)$/,(_,n,x,f)=>n+' · '+(strings[x]||x)+' · '+f)
        .replace(/^S(\d+-\d+) · (定位|简历|渠道|面试|入职)$/,(_,id,x)=>'S'+id+' · '+strings[x])
        .replace(/^(?:完成：?|标记完成：?)(.*)$/, (z,k)=>strings[k]?'Mark complete — '+strings[k]:z)
        .replace(/(◈ |▥ |▤ |◎ |↗ )?(电影|电视剧|纪录片|书籍|系统思维|决策判断|情绪与自洽|职业与商业|沟通与关系|执行与成长|职业定位|向上管理|价值表达|影响力与协作|带队与晋升|边界与谈判)(?= · |$| \/ )/g, (z,icon,k)=>(icon||'')+(strings[k]||k));
    }
    window.guideTerm = s => english ? lookup(s) : s;
    function translateNode(node){
      const parent=node.parentElement;
      if(!parent || parent.closest('script,style,textarea,svg,#lead,#mast,#support,#practice-note,#manual,.notice-pop,[data-en],[contenteditable]')) return;
      if(parent.closest('#jobRows td') && !parent.matches('option,button') && !parent.hasAttribute('colspan')) return;
      if(original.has(node)){
        const [zh,en]=original.get(node);
        if(node.data===en || node.data===zh){
          const next=t(zh,en);
          if(next!==node.data)node.data=next;
          return;
        }
        original.delete(node);
      }
      if(!english || !/[\u4e00-\u9fff]/.test(node.data))return;
      const source=node.data, s=source.trim();
      const translation=lookup(s);
      if(s===translation) return;
      if(parent.tagName==='OPTION' && !parent.hasAttribute('value'))parent.value=parent.value;
      const en=source.replace(s,()=>translation);
      original.set(node,[source,en]);
      node.data=en;
    }

    // A separate tab keeps the current exercise and scroll position while reading Chinese material.
    const sourceLinks = new WeakMap();
    function setReadingLink(a) {
      if (!sourceLinks.has(a)) {
        const ref = a.getAttribute('href') || '';
        if (!/^(?!https?:|\/|#)[^?#]+\.(?:html|md|pdf)(?:#.*)?$/i.test(ref)) return;
        sourceLinks.set(a, ['href','target','rel','title'].map(name=>[name,a.getAttribute(name)]));
      }
      const saved=sourceLinks.get(a);
      if (!english) {
        for(const [name,value] of saved) {
          if (value===null) a.removeAttribute(name); else a.setAttribute(name,value);
        }
        return;
      }
      const resource = new URL(saved[0][1],location.href);
      if (["compare.html"].includes(resource.pathname.split('/').pop())) {
        resource.searchParams.set('lang','en');
        if (choices[active]) resource.searchParams.set('topic',choices[active].dataset.choice);
        a.href=resource.href;
      } else {
        a.target='_blank';
        a.relList.add('noopener');
        a.title='Original in Chinese · Close the new tab to return';
      }
    }
    function localizeReader(scope){
      if(scope.nodeType===1) {
        if(scope.matches('a[href]')) setReadingLink(scope);
        scope.querySelectorAll('a[href]').forEach(setReadingLink);
      }
      if(scope.nodeType===3) return translateNode(scope);
      if(scope.nodeType!==1 || scope.matches('script,style,textarea,svg,#lead,#mast,#support,#practice-note,#manual,[data-en]'))return;
      const nodes=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
      while(nodes.nextNode())translateNode(nodes.currentNode);
      for (const el of [scope,...scope.querySelectorAll('[placeholder],[aria-label]')]) {
        if (el.closest('#lead,#mast,#support,#practice-note,#manual,[data-label-en]'))continue;
        for(const attr of ['placeholder','aria-label']) {
          if (!el.hasAttribute(attr)) continue;
          const key='data-original-'+attr;
          const value=el.getAttribute(key)||el.getAttribute(attr);
          const en=lookup(value);
          if(value!==en){
            el.setAttribute(key,value);
            el.setAttribute(attr,t(value,en));
          }
        }
      }
    }
    new MutationObserver(records=>{
      if(!english)return;
      for(const record of records){
        if(record.type==='characterData')translateNode(record.target);
        else record.addedNodes.forEach(localizeReader);
      }
    }).observe(document.body,{childList:true,subtree:true,characterData:true});


    function applyLanguage() {
      clearCopyFeedback();
      root.lang=t('zh-CN','en');
      document.title=t(title,"Job change and pay comparison · Andy");
      summary.content=t(abstract,"Compare fixed annual pay, estimate the cost of changing jobs and prepare your next salary negotiation.");
      locale.textContent=t('EN','中文');
      locale.lang=t('en','zh-CN');
      locale.setAttribute('aria-label',t('EN · Switch to English','中文 · 切换为中文'));
      all('[data-en]').forEach(el => {
        if (!el.hasAttribute('data-zh')) el.dataset.zh=el.textContent;
        el.textContent=t(el.dataset.zh,el.dataset.en);
      });
      all('[data-label-en]').forEach(el => {
        if (!el.dataset.labelZh) el.dataset.labelZh=el.getAttribute('aria-label');
        el.setAttribute('aria-label',t(el.dataset.labelZh,el.dataset.labelEn));
      });
      by('en-hint').hidden=!english;
      if (choices.length) choose(active);
      else { update(); refreshPractice(); }
      by('en-hint').textContent="Chinese originals open in a new tab. Close that tab to return to this exercise.";
      localizeReader(document.body);
    }
    locale.onclick = () => {
      english=!english;
      try { localStorage.setItem(prefs,t('zh','en')); } catch {}
      if (params.has('lang')) {
        const here=new URL(location.href);
        here.searchParams.delete('lang');
        try { history.replaceState(null,'',here); } catch {}
      }
      applyLanguage();
    };
    refreshPractice=mountPractice({
      "cases": {
        "compare": [
          [
            "两份薪酬的核对单",
            "Offer comparison note"
          ],
          [
            "还没写清的待遇条件",
            "Unconfirmed term"
          ],
          [
            "接受前要向谁核实什么",
            "Question and contact before accepting"
          ]
        ]
      },
      "site": "how-to-job-hop-and-raise-salary",
      "purpose": [
        "按保证年现金对齐口径",
        "Compare guaranteed annual cash"
      ],
      "service": [
        [
          "求职陪跑",
          "Job search coaching"
        ],
        [
          "需要他人反馈？可了解如何梳理目标岗位、项目经历和面试表达。",
          "Get feedback on role fit, project evidence and interview answers."
        ]
      ],
      "target": "career",
      "mode": "compare"
    });
    applyLanguage();
  };
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
