import { useState } from 'react';
import AgreementModal from '../components/AgreementModal.jsx';

const sections = [
  { icon: '🏫', title: '学校概况', body: [
    '石狮市第三中学是石狮市的一所中学，校园承载着同学们求知、成长与交流的日常。学校鼓励同学们保持好奇、勇于探索、尊重彼此，在青春岁月里向下扎根、向上生长。',
    '课堂上的专注、操场上的奔跑、舞台上的自信，共同构成了三中学子真实而鲜活的校园记忆。'
  ]},
  { icon: '🌱', title: '青春成长', body: ['青春意味着保持好奇、勇于探索、尊重彼此，也愿意不断超越昨天的自己。校园文化由每一位师生共同书写：'], list: [
    '勤学善思：保持好奇心，认真学习，主动探索感兴趣的领域。',
    '积极向上：面对困难保持信心，以积极的态度迎接挑战。',
    '尊重包容：独立思考、真诚表达，也尊重不同的观点与选择。',
    '不断成长：关注自己的进步，在每天的积累中成为更好的自己。'
  ]},
  { icon: '🎒', title: '校园生活', body: [
    '校园生活不只有课本和考试。课间的走廊、午后的操场、放学路上的晚霞，都是青春的一部分。我们鼓励同学们在学习之余，去发现身边的美好、记录真实的感受、认识志同道合的朋友。',
    '三中校园墙希望成为一个温和、友善的角落：你可以分享一次小小的进步，也可以倾诉一段暂时说不出口的心事；可以为同学的活动加油，也可以为陌生人送上一句鼓励。'
  ]},
  { icon: '✨', title: '校园墙能做什么', list: [
    '八大板块：表白墙、失物招领、二手交易、吐槽、问答、求助、活动、其他，按需发帖。',
    '多媒体发布：支持图片、视频、语音和伪实况，发帖数量不设上限。',
    '匿名表达：可选择匿名发布，管理员仍可核查真实身份，保障社区安全。',
    '私信与群聊：支持文字、图片、视频、文件和语音，也可发送表情包与红包。',
    '校园币与表情包库：完成互动可获得校园币；表情包库支持用户投稿、定价上架，其他同学可用校园币下载。',
    '内容审核：帖子、投稿均需审核，违规内容会被处理，共同维护干净的校园环境。'
  ]},
  { icon: '🤝', title: '社区公约', list: [
    '尊重每一位同学，不发布人身攻击、造谣、歧视或骚扰内容。',
    '不泄露他人隐私，包括姓名、班级、联系方式、照片等。',
    '不发布违法违规、低俗暴力或广告刷屏内容。',
    '理性讨论、友善表达，遇到问题可通过举报或反馈渠道联系我们。'
  ], body: ['校园墙由同学共同使用，也由同学共同守护。你的一次善意回复，可能正好照亮别人的一天。']},
  { icon: '💡', title: '使用小贴士', list: [
    '网页版与 App 数据实时同步，可任选一个使用。',
    'App 更新无需反复下载：大退后重新打开即可自动拉取最新版本。',
    '拍照、录像、录音首次使用需要授予相机与麦克风权限。',
    '遇到问题可发送邮件至 hx_gnet@qq.com，或通过下方在线客服反馈。'
  ]},
  { icon: '📜', title: '用户协议与免责声明', body: ['注册、发帖、私信、转账、红包、充值及表情包投稿等操作均需遵守平台规则。用户之间的交易、转账与线下见面请自行判断风险，平台不提供担保。'], agreement: true }
];

function ActionLink({ href, icon, title, detail, external = false }) {
  return <a className="ps-about-action" href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
    <span className="ps-about-action-icon" aria-hidden="true">{icon}</span>
    <span className="ps-about-action-copy"><strong>{title}</strong><small>{detail}</small></span>
    <span className="ps-about-action-arrow" aria-hidden="true">↗</span>
  </a>;
}

export default function About() {
  const [showAgreement, setShowAgreement] = useState(false);
  return <div className="page ps-about-page">
    <div className="container ps-about-container">
      <header className="ps-about-hero">
        <div className="ps-about-eyebrow">SHISHI NO.3 CAMPUS WALL</div>
        <h1>🏫 三中校园介绍</h1>
        <p>以青春之我，建青春之三中</p>
        <div className="ps-about-school">石狮市第三中学 · 校园交流与分享平台</div>
      </header>

      <section className="ps-about-actions" aria-label="应用入口">
        <ActionLink href="https://www.webintoapp.com/download/apk/1757204/app-release.apk" icon="📲" title="下载 App 安装包" detail="安卓安装包 · 点击下载" external />
        <ActionLink href="https://szxyq.pages.dev" icon="🌐" title="打开网页版" detail="szxyq.pages.dev" external />
      </section>
      <p className="ps-about-tip">💡 App 更新提示：强制关闭 App 后重新打开，可自动刷新到最新网页版本。</p>

      <section className="ps-about-stats" aria-label="学校与平台概览">
        <div className="ps-about-stat"><span>🏫</span><strong>青春成长</strong><small>勤学善思 · 积极向上</small></div>
        <div className="ps-about-stat"><span>📍</span><strong>灵秀片区</strong><small>石狮市</small></div>
        <div className="ps-about-stat"><span>🦅</span><strong>青春成长</strong><small>文化内核</small></div>
        <div className="ps-about-stat"><span>💬</span><strong>校园墙</strong><small>师生交流平台</small></div>
      </section>

      <section className="ps-about-content">
        {sections.map((section, index) => <article className="ps-about-section" key={section.title}>
          <div className="ps-about-section-heading"><span>{section.icon}</span><div><small>0{index + 1}</small><h2>{section.title}</h2></div></div>
          {section.body?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {section.list && <ul>{section.list.map((item, i) => <li key={i}>{item}</li>)}</ul>}
          {section.agreement && <button type="button" className="ps-about-button" onClick={() => setShowAgreement(true)}>查看完整用户协议 <span>→</span></button>}
        </article>)}
      </section>

      <section className="ps-about-contact">
        <div className="ps-about-contact-heading"><span>📮</span><div><h2>问题反馈 · 联系我们</h2><p>有建议或遇到问题？欢迎联系我们</p></div></div>
        <ActionLink href="mailto:hx_gnet@qq.com" icon="✉️" title="反馈邮箱" detail="hx_gnet@qq.com" />
        <div className="ps-about-contact-item"><span className="ps-about-action-icon">📰</span><span className="ps-about-action-copy"><strong>服务号「虎孝服务」</strong><small>客服 UID：hxGnet</small></span></div>
        <div className="ps-about-contact-item"><span className="ps-about-action-icon">🛠️</span><span className="ps-about-action-copy"><strong>服务号「虎孝服务」</strong><small>客服 UID：hxGnet</small></span></div>
        <ActionLink href="https://work.weixin.qq.com/ca/cawcde6393385f3cec" icon="💬" title="在线微信客服" detail="点击联系人工客服" external />
      </section>

      <footer className="ps-about-footer">弘扬青春成长<br /><strong>勤学善思 · 积极向上 · 尊重包容 · 不断成长</strong></footer>
    </div>
    <AgreementModal open={showAgreement} onClose={() => setShowAgreement(false)} />
  </div>;
}
