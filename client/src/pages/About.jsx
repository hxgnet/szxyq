import { useState } from 'react';
import AgreementModal from '../components/AgreementModal.jsx';
import { AppIcon } from '../components/IconPicker.jsx';

const sections = [
  { icon:'School', title:'学校概况', body:[
    '石狮市第三中学是石狮市的一所中学，校园承载着同学们求知、成长与交流的日常。学校鼓励同学们保持好奇、勇于探索、尊重彼此，在青春岁月里向下扎根、向上生长。',
    '课堂上的专注、操场上的奔跑、舞台上的自信，共同构成了三中学子真实而鲜活的校园记忆。',
  ]},
  { icon:'Sprout', title:'青春成长', body:['青春意味着保持好奇、勇于探索、尊重彼此，也愿意不断超越昨天的自己。校园文化由每一位师生共同书写：'], list:[
    '勤学善思：保持好奇心，认真学习，主动探索感兴趣的领域。',
    '积极向上：面对困难保持信心，以积极的态度迎接挑战。',
    '尊重包容：独立思考、真诚表达，也尊重不同的观点与选择。',
    '不断成长：关注自己的进步，在每天的积累中成为更好的自己。',
  ]},
  { icon:'Backpack', title:'校园生活', body:[
    '校园生活不只有课本和考试。课间的走廊、午后的操场、放学路上的晚霞，都是青春的一部分。我们鼓励同学们在学习之余，去发现身边的美好、记录真实的感受、认识志同道合的朋友。',
    '三中校园墙希望成为一个温和、友善的角落：你可以分享一次小小的进步，也可以倾诉一段暂时说不出口的心事；可以为同学的活动加油，也可以为陌生人送上一句鼓励。',
  ]},
  { icon:'Sparkles', title:'校园墙能做什么', list:[
    '八大板块：表白墙、失物招领、二手交易、吐槽、问答、求助、活动、其他，按需发帖。',
    '多媒体发布：支持图片、视频、语音和伪实况，发帖数量不设上限。',
    '匿名表达：可选择匿名发布，管理员仍可核查真实身份，保障社区安全。',
    '私信与群聊：支持文字、图片、视频、文件和语音，也可发送表情包与红包。',
    '闪币与表情包库：完成互动可获得闪币；表情包库支持用户投稿、定价上架，其他同学可用闪币下载。',
    '内容审核：帖子、投稿均需审核，违规内容会被处理，共同维护干净的校园环境。',
  ]},
  { icon:'HeartHandshake', title:'社区公约', list:[
    '尊重每一位同学，不发布人身攻击、造谣、歧视或骚扰内容。',
    '不泄露他人隐私，包括姓名、班级、联系方式、照片等。',
    '不发布违法违规、低俗暴力或广告刷屏内容。',
    '理性讨论、友善表达，遇到问题可通过举报或反馈渠道联系我们。',
  ], body:['校园墙由同学共同使用，也由同学共同守护。你的一次善意回复，可能正好照亮别人的一天。']},
  { icon:'Lightbulb', title:'使用小贴士', list:[
    '网页版与 App 数据实时同步，可任选一个使用。',
    'App 更新无需反复下载：大退后重新打开即可自动拉取最新版本。',
    '拍照、录像、录音首次使用需要授予相机与麦克风权限。',
    '遇到问题可发送邮件至 hx_gnet@qq.com，或通过下方在线客服反馈。',
  ]},
  { icon:'ScrollText', title:'用户协议与免责声明', body:[
    '注册、发帖、私信、转账、红包、充值及表情包投稿等操作均需遵守平台规则。用户之间的交易、转账与线下见面请自行判断风险，平台不提供担保。',
  ], agreement:true},
];

const ink = 'var(--ink)';
const muted = 'var(--muted)';
const line = 'var(--line)';
const paragraph = { margin:'8px 0', color:muted, fontSize:12, lineHeight:1.8 };

function ActionLink({href, icon, title, detail, external=false}) {
  return <a href={href} target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined}
    style={{display:'flex',alignItems:'center',gap:11,minWidth:0,padding:'12px 0',color:ink,textDecoration:'none',borderBottom:`1px solid ${line}`}}>
    <span aria-hidden="true" style={{display:'grid',placeItems:'center',width:36,height:36,flex:'0 0 36px',border:`1px solid ${line}`,borderRadius:10,background:'var(--canvas)',fontSize:16}}><AppIcon name={icon} size={18}/></span>
    <span style={{display:'grid',gap:3,minWidth:0,flex:1}}>
      <strong style={{color:ink,fontSize:12,fontWeight:700}}>{title}</strong>
      <small style={{color:muted,fontSize:10,overflowWrap:'anywhere'}}>{detail}</small>
    </span>
    <span aria-hidden="true" style={{color:muted,fontSize:16}}><AppIcon name="ArrowUpRight" size={16}/></span>
  </a>;
}

export default function About() {
  const [showAgreement,setShowAgreement] = useState(false);
  return <div className="page" style={{width:'100%',maxWidth:900,margin:'0 auto',padding:'8px 0 28px'}}>
    <header style={{padding:'16px 0 18px',borderBottom:`1px solid ${line}`}}>
      <div style={{marginBottom:8,color:muted,fontSize:10,fontWeight:700,letterSpacing:'.12em'}}>SHISHI NO.3 CAMPUS WALL</div>
      <h1 style={{margin:0,color:ink,fontSize:'clamp(25px,4vw,34px)',lineHeight:1.2,fontWeight:780,letterSpacing:'-.04em'}}><AppIcon name="School" size={25}/> 石狮市第三中学</h1>
      <p style={{margin:'9px 0 4px',color:'var(--primary)',fontSize:14,fontWeight:650}}>以青春之我，建青春之三中</p>
      <div style={{color:muted,fontSize:11,lineHeight:1.6}}>校园介绍 · 校园文化 · 社区交流</div>
    </header>

    <section aria-label="应用入口" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:14,margin:'12px 0 6px'}}>
      <ActionLink href="https://www.webintoapp.com/download/apk/1757204/app-release.apk" icon="Smartphone" title="下载 App 安装包" detail="安卓安装包 · 点击下载" external />
      <ActionLink href="https://szxyq.pages.dev" icon="Globe" title="打开网页版" detail="szxyq.pages.dev" external />
    </section>
    <p style={{margin:'7px 0 16px',color:muted,fontSize:10,lineHeight:1.6}}><AppIcon name="Lightbulb" size={14}/> App 更新提示：强制关闭 App 后重新打开，可自动刷新到最新网页版本。</p>

    <section aria-label="学校与平台概览" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(135px,1fr))',gap:0,margin:'16px 0 20px',padding:'12px 0',borderTop:`1px solid ${line}`,borderBottom:`1px solid ${line}`}}>
      {[
        ['School','青春成长','勤学善思 · 积极向上'],
        ['MapPin','石狮市','校园所在城市'],
        ['Sprout','尊重包容','校园文化'],
        ['MessageCircle','校园墙','师生交流平台'],
      ].map(([icon,title,detail])=><div key={title} style={{display:'grid',gap:4,padding:'5px 10px',borderRight:`1px solid ${line}`}}>
        <span style={{fontSize:15}}><AppIcon name={icon} size={18}/></span><strong style={{color:ink,fontSize:11}}>{title}</strong><small style={{color:muted,fontSize:9,lineHeight:1.4}}>{detail}</small>
      </div>)}
    </section>

    <section aria-label="校园介绍内容" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,310px),1fr))',columnGap:30,rowGap:0}}>
      {sections.map((section,index)=><article key={section.title} style={{minWidth:0,padding:'16px 0 18px',borderBottom:`1px solid ${line}`}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
          <span style={{display:'grid',placeItems:'center',width:31,height:31,flex:'0 0 31px',border:`1px solid ${line}`,borderRadius:9,background:'var(--canvas)',fontSize:15}}><AppIcon name={section.icon} size={17}/></span>
          <div style={{display:'grid',gap:2}}>
            <small style={{color:muted,fontSize:9,letterSpacing:'.08em'}}>0{index+1}</small>
            <h2 style={{margin:0,color:ink,fontSize:14,fontWeight:750}}>{section.title}</h2>
          </div>
        </div>
        {section.body?.map((p,i)=><p key={i} style={paragraph}>{p}</p>)}
        {section.list && <ul style={{display:'grid',gap:7,margin:'8px 0 0',paddingLeft:17,color:muted,fontSize:11,lineHeight:1.7}}>
          {section.list.map((item,i)=><li key={i}>{item}</li>)}
        </ul>}
        {section.agreement && <button type="button" onClick={()=>setShowAgreement(true)}
          style={{minHeight:34,marginTop:10,padding:'7px 12px',border:`1px solid ${line}`,borderRadius:999,background:'var(--canvas)',color:ink,fontSize:11,boxShadow:'none'}}>
          查看完整用户协议 <span aria-hidden="true">→</span>
        </button>}
      </article>)}
    </section>

    <section aria-label="联系我们" style={{marginTop:22,paddingTop:16,borderTop:`1px solid ${line}`}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
        <span><AppIcon name="Mail" size={20}/></span><div>
          <h2 style={{margin:0,color:ink,fontSize:14}}>问题反馈 · 联系我们</h2>
          <p style={{margin:'3px 0 0',color:muted,fontSize:10}}>有建议或遇到问题？欢迎联系我们</p>
        </div>
      </div>
      <ActionLink href="mailto:hx_gnet@qq.com" icon="Mail" title="反馈邮箱" detail="hx_gnet@qq.com"/>
      <div style={{display:'flex',alignItems:'center',gap:11,padding:'12px 0',borderBottom:`1px solid ${line}`}}>
        <span style={{display:'grid',placeItems:'center',width:36,height:36,border:`1px solid ${line}`,borderRadius:10,background:'var(--canvas)'}}><AppIcon name="Newspaper" size={18}/></span>
        <span style={{display:'grid',gap:3}}><strong style={{color:ink,fontSize:12}}>服务号「虎孝服务」</strong><small style={{color:muted,fontSize:10}}>客服 UID：hxGnet</small></span>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:11,padding:'12px 0',borderBottom:`1px solid ${line}`}}>
        <span style={{display:'grid',placeItems:'center',width:36,height:36,border:`1px solid ${line}`,borderRadius:10,background:'var(--canvas)'}}><AppIcon name="Wrench" size={18}/></span>
        <span style={{display:'grid',gap:3}}><strong style={{color:ink,fontSize:12}}>服务号「虎孝服务」</strong><small style={{color:muted,fontSize:10}}>客服 UID：hxGnet</small></span>
      </div>
      <ActionLink href="https://work.weixin.qq.com/ca/cawcde6393385f3cec" icon="MessageCircle" title="在线微信客服" detail="点击联系人工客服" external/>
    </section>
    <footer style={{marginTop:24,padding:'15px 0 0',borderTop:`1px solid ${line}`,color:muted,fontSize:10,lineHeight:1.9,textAlign:'center'}}>
      弘扬青春成长<br/><strong style={{color:ink,fontSize:11}}>勤学善思 · 积极向上 · 尊重包容 · 不断成长</strong>
    </footer>
    <AgreementModal open={showAgreement} onClose={()=>setShowAgreement(false)}/>
  </div>;
}
