export type ProfileIcon =
  | "book"
  | "map"
  | "users"
  | "sparkles"
  | "calendar"
  | "heart"
  | "link"
  | "message";

export type ProfileButton =
  | {
      label: string;
      icon: ProfileIcon;
      type: "modal";
      title: string;
      content: string;
    }
  | {
      label: string;
      icon: ProfileIcon;
      type: "link";
      href: string;
    };

export const siteConfig = {
  siteUrl: "https://xiaowang.jennifer-lab.me",
  nickname: "工师小王学长",
  tagline: "吉林工师 · 新生答疑",
  avatar: "/avatar-xiaowang.jpg",
  statusText: "在线，通常很快回复",
  school: {
    name: "吉林工程技术师范学院",
    role: "工师学长 · 新生答疑助手",
    description:
      "嗨，我是工师小王学长。关于选课、宿舍、社团和校园生活，有问题都可以来问我。",
  },
  contact: {
    wechat: "vir9428",
    qq: "56611359",
    email: "hello@example.com",
  },
  qrCode: "/wechat-qr-xiaowang.jpg",
  qrCodeAlt: "工师小王学长的微信二维码",
  buttons: [
    {
      label: "新生报到要带什么？",
      icon: "book",
      type: "modal",
      title: "新生报到清单",
      content:
        "建议提前准备录取通知书、身份证及复印件、证件照、银行卡、少量现金和常用药品。被褥及生活用品可根据学校通知选择自带或到校购买。",
    },
    {
      label: "宿舍条件怎么样？",
      icon: "users",
      type: "modal",
      title: "宿舍生活",
      content:
        "宿舍配置会因楼栋不同略有差异。建议带好插线板、床帘、收纳用品和防滑拖鞋；大功率电器通常不允许使用，具体以当年宿管规定为准。",
    },
    {
      label: "学校地图导航",
      icon: "map",
      type: "link",
      href: "https://map.baidu.com/",
    },
    {
      label: "学校食堂推荐",
      icon: "heart",
      type: "modal",
      title: "食堂小攻略",
      content:
        "早餐建议错峰 10 分钟，午餐热门窗口排队较快。第一次到校可以先办好校园卡，再从一楼基础窗口慢慢探索，总能找到你的固定菜单。",
    },
    {
      label: "校园生活指南",
      icon: "sparkles",
      type: "modal",
      title: "校园生活指南",
      content:
        "刚入学先熟悉教学楼、医务室、快递点和打印店的位置。课程群里的通知要及时查看，重要日程建议同步到手机日历。",
    },
    {
      label: "学校官方网站",
      icon: "link",
      type: "link",
      href: "https://www.jlenu.edu.cn/",
    },
    {
      label: "近期重要时间",
      icon: "calendar",
      type: "modal",
      title: "近期重要时间",
      content:
        "报到、军训、选课与考试安排每年可能调整，请优先查看录取通知书、辅导员通知和学校官网。这里的内容可在 config.ts 中随时更新。",
    },
    {
      label: "在线向我提问",
      icon: "message",
      type: "link",
      href: "mailto:hello@example.com?subject=校园问题咨询",
    },
  ] satisfies ProfileButton[],
  seo: {
    title: "工师小王学长｜吉林工师新生答疑",
    description:
      "工师小王学长的校园个人主页，提供吉林工程技术师范学院新生报到、宿舍生活、校园导航与日常答疑。",
    keywords: ["工师小王学长", "吉林工程技术师范学院", "新生答疑", "校园指南"],
  },
} as const;
