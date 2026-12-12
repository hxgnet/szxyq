import { useState } from 'react';
import AgreementModal from '../components/AgreementModal.jsx';

export default function About() {
  const [showAgreement, setShowAgreement] = useState(false);
  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">🏫 校园介绍</h1>

        <a
          className="about-download"
          href="https://www.webintoapp.com/download/apk/1757204/app-release.apk"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="about-download-icon">📲</span>
          <span className="about-download-text">
            <strong>下载 App 安装包</strong>
            <small>安卓安装包，点击直接下载</small>
          </span>
          <span className="about-download-arrow">›</span>
        </a>
        <div className="about-download-tip">💡 无需频繁下载更新：大退（强制关闭）App 后重新打开，即可自动刷新到最新版本。</div>

        <a
          className="about-download"
          href="https://szxyq.pages.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="about-download-icon">🌐</span>
          <span className="about-download-text">
            <strong>网页版地址</strong>
            <small>https://szxyq.pages.dev</small>
          </span>
          <span className="about-download-arrow">›</span>
        </a>

        <div className="about-facts">
          <div className="about-fact"><span>🏫</span><strong>青春校园</strong><small>校园记忆</small></div>
          <div className="about-fact"><span>📍</span><strong>石狮市</strong><small>石狮市</small></div>
          <div className="about-fact"><span>🌱</span><strong>青春成长</strong><small>文化内核</small></div>
          <div className="about-fact"><span>💬</span><strong>校园墙</strong><small>师生交流平台</small></div>
        </div>

        <div className="detail-card about-card">
          <div className="footer-brand">三中校园墙 · SHISHI NO.3 CAMPUS WALL</div>
          <div className="footer-line" />
          <div className="footer-slogan">以青春之我，建青春之三中</div>
          <div className="footer-meta">石狮市第三中学 · 校园交流与分享平台</div>

          <div className="about-section">
            <h3>学校概况</h3>
            <p>石狮市第三中学位于石狮市，是一所青春校园实验学校。学校秉承“青春成长”，引导学子勤学善思、积极向上、尊重包容、不断成长，在青春岁月里向下扎根、向上生长。</p>
            <p>从小学到初中，九年时光在这里连成一条完整的成长线。课堂上的专注、操场上的奔跑、舞台上的自信，共同构成了三中学子真实而鲜活的校园记忆。</p>
          </div>

          <div className="about-section">
            <h3>青春成长</h3>
            <p>“大鹏”取自《庄子·逍遥游》，寓意志存高远、展翅万里。学校将青春成长融入日常教育，希望每一位同学既能脚踏实地，也能仰望星空：</p>
            <ul className="about-list">
              <li><strong>勤学善思</strong>：保持好奇心，认真学习，主动探索感兴趣的领域。</li>
              <li><strong>积极向上</strong>：面对困难保持信心，以积极的态度迎接挑战。</li>
              <li><strong>尊重包容</strong>：独立思考、真诚表达，也尊重不同的观点与选择。</li>
              <li><strong>不断成长</strong>：关注自己的进步，在每天的积累中成为更好的自己。</li>
            </ul>
          </div>

          <div className="about-section">
            <h3>校园生活</h3>
            <p>校园生活不只有课本和考试。课间的走廊、午后的操场、放学路上的晚霞，都是青春的一部分。我们鼓励同学们在学习之余，去发现身边的美好、记录真实的感受、认识志同道合的朋友。</p>
            <p>三中校园墙希望成为一个温和、友善的角落：你可以分享一次小小的进步，也可以倾诉一段暂时说不出口的心事；可以为同学的活动加油，也可以为陌生人送上一句鼓励。</p>
          </div>

          <div className="about-section">
            <h3>校园墙能做什么</h3>
            <ul className="about-list">
              <li><strong>八大板块</strong>：表白墙、失物招领、二手交易、吐槽、问答、求助、活动、其他，按需发帖。</li>
              <li><strong>多媒体发布</strong>：支持图片、视频、语音和伪实况，发帖数量不设上限。</li>
              <li><strong>匿名表达</strong>：可选择匿名发布，管理员仍可核查真实身份，保障社区安全。</li>
              <li><strong>私信与群聊</strong>：支持文字、图片、视频、文件和语音，也可发送表情包与红包。</li>
              <li><strong>校园币与表情包库</strong>：完成互动可获得校园币；表情包库支持用户投稿、定价上架，其他同学可用校园币下载。</li>
              <li><strong>内容审核</strong>：帖子、投稿均需审核，违规内容会被处理，共同维护干净的校园环境。</li>
            </ul>
          </div>

          <div className="about-section">
            <h3>社区公约</h3>
            <ul className="about-list">
              <li>尊重每一位同学，不发布人身攻击、造谣、歧视或骚扰内容。</li>
              <li>不泄露他人隐私，包括姓名、班级、联系方式、照片等。</li>
              <li>不发布违法违规、低俗暴力或广告刷屏内容。</li>
              <li>理性讨论、友善表达，遇到问题可通过举报或反馈渠道联系我们。</li>
            </ul>
            <p>校园墙由同学共同使用，也由同学共同守护。你的一次善意回复，可能正好照亮别人的一天。</p>
          </div>

          <div className="about-section">
            <h3>使用小贴士</h3>
            <ul className="about-list">
              <li>网页版与 App 数据实时同步，可任选一个使用。</li>
              <li>App 更新无需反复下载：大退后重新打开即可自动拉取最新版本。</li>
              <li>拍照、录像、录音首次使用需要授予相机与麦克风权限。</li>
              <li>遇到问题可发送邮件至 hx_gnet@qq.com，或通过下方在线客服反馈。</li>
            </ul>
          </div>

          <div className="about-section">
            <h3>用户协议与免责声明</h3>
            <p>注册、发帖、私信、转账、红包、充值及表情包投稿等操作均需遵守平台规则。用户之间的交易、转账与线下见面请自行判断风险，平台不提供担保。</p>
            <button type="button" className="btn btn-secondary" style={{ marginTop: 8 }} onClick={() => setShowAgreement(true)}>查看完整协议</button>
          </div>
        </div>

        <div className="about-contact-card">
          <div className="about-contact-title">📮 问题反馈 · 联系我们</div>
          <a className="about-contact-row" href="mailto:hx_gnet@qq.com">
            <span className="about-contact-icon">✉️</span>
            <span className="about-contact-main">
              <strong>反馈邮箱</strong>
              <small>hx_gnet@qq.com</small>
            </span>
            <span className="about-contact-arrow">›</span>
          </a>
          <div className="about-contact-row">
            <span className="about-contact-icon">📰</span>
            <span className="about-contact-main">
              <strong>公众号「鹏山实验学校」</strong>
              <small>PSXX202109</small>
            </span>
          </div>
          <div className="about-contact-row">
            <span className="about-contact-icon">🛠️</span>
            <span className="about-contact-main">
              <strong>服务号「虎孝服务」</strong>
              <small>hx_Gnet</small>
            </span>
          </div>
          <a
            className="about-contact-row"
            href="https://work.weixin.qq.com/ca/cawcde6393385f3cec"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="about-contact-icon">💬</span>
            <span className="about-contact-main">
              <strong>在线微信客服</strong>
              <small>点击联系人工客服</small>
            </span>
            <span className="about-contact-arrow">›</span>
          </a>
        </div>

        <div className="detail-card about-card">
          <div className="footer-copy">以青春之我，建青春之三中 · 今天，校园由你发声</div>
        </div>
      </div>
      <AgreementModal open={showAgreement} onClose={() => setShowAgreement(false)} />
    </div>
  );
}
