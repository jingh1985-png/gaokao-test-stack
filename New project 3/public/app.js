const views = [
  ["dashboard", "工作台"],
  ["students", "学生管理"],
  ["blueprint", "双向细目表"],
  ["questions", "题库管理"],
  ["weaknesses", "薄弱点记录"],
  ["practice", "自动组题"],
  ["results", "训练结果"]
];

const EXAM_TAGS = [
  {
    topic: "听力",
    groups: [
      ["事实细节", ["时间", "地点", "人物", "数字", "原因", "结果"]],
      ["推理判断", ["人物关系", "地点场景", "说话人意图", "隐含态度"]],
      ["主旨理解", ["对话主题", "独白主题", "事件概括"]],
      ["信息整合", ["多轮信息整合", "先后顺序", "条件筛选"]],
      ["听力错因", ["关键词漏听", "数字混淆", "同义替换不识别", "转折后信息漏掉", "背景词汇不足"]]
    ]
  },
  {
    topic: "阅读理解",
    groups: [
      ["细节理解", ["直接细节", "间接细节", "信息匹配", "条件筛选"]],
      ["推理判断", ["原因推断", "结果推断", "人物心理", "作者意图", "隐含意义"]],
      ["主旨大意", ["全文主旨", "段落大意", "最佳标题"]],
      ["词义猜测", ["生词含义", "短语含义", "代词指代"]],
      ["结构逻辑", ["段落功能", "例证作用", "转折让步", "因果关系"]],
      ["观点态度", ["作者态度", "人物态度", "语气判断"]],
      ["阅读错因", ["定位失败", "同义替换失败", "长难句障碍", "选项偷换概念", "过度推断"]]
    ]
  },
  {
    topic: "七选五",
    groups: [
      ["位置功能", ["段首句", "段中句", "段尾句"]],
      ["衔接方式", ["词汇复现", "代词指代", "逻辑连接", "上下义关系"]],
      ["逻辑关系", ["并列", "转折", "因果", "递进", "举例", "总结"]],
      ["错因", ["只看空格单句", "不看段落主题", "忽略代词", "忽略逻辑词", "被相似选项干扰"]]
    ]
  },
  {
    topic: "完形填空",
    groups: [
      ["词汇辨析", ["动词", "名词", "形容词", "副词", "短语动词"]],
      ["语篇逻辑", ["因果", "转折", "递进", "让步", "对比", "时间顺序"]],
      ["情感态度", ["人物心理", "情绪变化", "主题升华"]],
      ["复现照应", ["原词复现", "同义复现", "反义照应", "上下文提示"]],
      ["错因", ["只凭中文意思选词", "不看上下文", "不懂情感线", "固定搭配薄弱"]]
    ]
  },
  {
    topic: "语法填空",
    groups: [
      ["谓语动词", ["时态", "语态", "主谓一致"]],
      ["非谓语动词", ["to do", "doing", "done"]],
      ["词性转换", ["名词", "动词", "形容词", "副词"]],
      ["从句", ["定语从句", "名词性从句", "状语从句"]],
      ["虚词", ["冠词", "介词", "代词", "连词"]],
      ["形容词副词", ["比较级", "最高级"]],
      ["错因", ["不会划分句子成分", "谓语非谓语混淆", "固定搭配不熟", "词性判断错误"]]
    ]
  },
  {
    topic: "应用文写作",
    groups: [
      ["审题", ["写作对象", "写作目的", "内容要点", "文体格式"]],
      ["表达", ["得体性", "准确性", "连贯性", "丰富性"]],
      ["错因", ["要点遗漏", "格式错误", "语气不当", "句子错误", "内容空泛"]]
    ]
  },
  {
    topic: "读后续写",
    groups: [
      ["原文理解", ["人物", "情节", "冲突", "线索", "主题"]],
      ["情节设计", ["合理性", "连贯性", "冲突解决", "主题升华"]],
      ["语言表达", ["动作描写", "心理描写", "环境描写", "衔接照应"]],
      ["错因", ["跑题", "人物性格不一致", "情节突兀", "主题弱", "语言错误多"]]
    ]
  }
];

const QUESTION_EXCEL_HEADERS = [
  "题号", "题型", "主题语境", "话题", "文本类型", "一级考点", "二级考点", "分值", "能力层级", "难度",
  "正确答案", "错因标签", "补救资源", "文本材料", "题干", "选项A", "选项B", "选项C", "选项D",
  "选项E", "选项F", "选项G", "解析", "来源", "是否审核"
];

const QUESTION_TYPE_BLUEPRINTS = {
  "听力": {
    textTypes: ["短对话", "长对话", "独白"],
    points: {
      "细节理解能力": ["时间", "地点", "数字", "人物", "事件", "原因", "方式", "其他"],
      "推理判断能力": ["人物关系", "态度观点", "意图目的"],
      "概括能力": ["对话主题", "独白主旨"]
    }
  },
  "阅读理解": {
    textTypes: ["应用文", "记叙文", "说明文", "议论文", "新闻报道", "研究类文本"],
    points: {
      "文本信息处理层面": ["细节理解", "全文主旨", "段落大意", "逻辑关系", "推理判断", "语境猜词"],
      "文本深层": ["观点态度", "写作目的"],
      "语言层": ["词汇句法"],
      "认知过程": ["识别", "辨析", "解构", "分析", "推理", "概括", "重构", "创新"]
    }
  },
  "七选五": {
    textTypes: ["说明文", "议论文", "方法建议类", "记叙文"],
    points: {
      "位置功能": ["段首主题句", "段中承接句", "段尾总结句"],
      "衔接方式": ["词汇复现", "代词指代", "逻辑连接", "上下义关系"],
      "逻辑关系": ["并列", "转折", "因果", "递进", "举例", "总结"]
    }
  },
  "完形填空": {
    textTypes: ["夹叙夹议", "记叙文", "说明文"],
    points: {
      "词汇层面": ["动词", "名词", "形容词", "副词", "连词", "固定搭配"],
      "语篇层面": ["句中", "句间", "段间", "篇章"],
      "综合层": ["常识背景", "主题升华", "情感态度"]
    }
  },
  "语法填空": {
    textTypes: ["说明文", "记叙文", "应用文", "短文语境"],
    points: {
      "有提示词": ["谓语动词", "非谓语动词", "名词", "代词", "形容词", "副词"],
      "无提示词": ["介词", "冠词", "连词", "引导词"],
      "句法层面": ["从句", "主谓一致", "固定搭配", "比较级最高级"]
    }
  },
  "应用文写作": {
    textTypes: ["通知", "邀请信", "建议信", "投稿", "报道", "倡议", "申请信", "感谢信"],
    points: {
      "考查能力": ["读", "写", "看"],
      "考查点": ["文本解读能力", "情节构思能力", "情感把控能力", "场景描写能力", "语言运用能力", "篇章架构能力", "审题能力"]
    }
  },
  "读后续写": {
    textTypes: ["记叙文续写", "故事续写"],
    points: {
      "文本解读能力": ["伏笔", "冲突", "人物"],
      "情节构思能力": ["P1情绪承接", "P1人物动作", "P1人物互动", "P1情节点变化", "P2呼应首句", "P2解决冲突", "P2主题升华", "P2原文照应"],
      "情感把控能力": ["情绪变化", "情感递进", "人物态度", "主题情感"],
      "场景描写能力": ["动作描写", "心理描写", "语言描写", "环境描写"],
      "语言运用能力": ["with复合结构", "分词短语", "独立主格结构", "从句", "强调句", "倒装句"],
      "篇章架构能力": ["段落衔接", "首句承接", "结尾收束", "原文照应"],
      "审题合规能力": ["续写方向", "人物一致", "时态人称", "两段首句约束", "情节合理性", "字数要求", "不新增核心人物", "不改变原文设定"]
    }
  }
};

const QUESTION_BANK_TYPE_DEFS = [
  {
    key: "listening-short",
    label: "听力短对话",
    topicName: "听力",
    textTypes: ["短对话"],
    points: {
      "细节理解能力": ["时间", "地点", "数字", "人物", "事件"],
      "推理判断能力": ["人物关系", "地点场景", "态度观点", "意图目的"]
    }
  },
  {
    key: "listening-long",
    label: "听力长对话",
    topicName: "听力",
    textTypes: ["长对话"],
    points: {
      "细节理解能力": ["原因", "方式", "计划", "结果", "选择依据"],
      "信息整合能力": ["多轮信息整合", "条件筛选", "顺序判断"]
    }
  },
  {
    key: "listening-monologue",
    label: "听力独白",
    topicName: "听力",
    textTypes: ["独白"],
    points: {
      "概括能力": ["独白主旨", "说话目的", "主题概括"],
      "细节理解能力": ["时间", "地点", "人物", "事件", "数字", "顺序"]
    }
  },
  {
    key: "reading-a",
    label: "阅读A",
    topicName: "阅读理解",
    textTypes: ["应用文", "广告", "通知", "网页信息"],
    points: {
      "信息检索能力": ["细节定位", "信息匹配", "条件筛选"]
    }
  },
  {
    key: "reading-b",
    label: "阅读B",
    topicName: "阅读理解",
    textTypes: ["记叙文", "人物故事"],
    points: {
      "情节理解能力": ["事件发展", "情节线索", "人物行为"],
      "人物分析能力": ["人物情感", "人物心理", "写作目的", "推理判断"]
    }
  },
  {
    key: "reading-c",
    label: "阅读C",
    topicName: "阅读理解",
    textTypes: ["说明文", "科普文", "研究类文本"],
    points: {
      "信息整合能力": ["实验过程", "概念解释", "研究结论"],
      "逻辑分析能力": ["因果关系", "推理判断", "词义猜测"]
    }
  },
  {
    key: "reading-d",
    label: "阅读D",
    topicName: "阅读理解",
    textTypes: ["议论文", "观点类文本", "社会现象"],
    points: {
      "高阶思维能力": ["作者态度", "主旨大意", "论证结构", "观点推断"],
      "观点判断能力": ["作者观点", "他人观点", "让步转折", "态度词判断"]
    }
  }
];

const BLUEPRINT_FRAMEWORK = [
  ["听力", "1-20，约30分", "短对话、长对话、独白", "获取信息、推理判断、理解意图", "事实细节、数字时间、地点关系、人物关系、观点态度、主旨大意、说话人意图", "听不出关键词、数字混淆、只听局部、不懂转折、不会预测", "听前预测、关键词定位、同义替换、场景词汇、精听复述"],
  ["阅读理解A篇", "21-23，约7.5分", "应用文、广告、通知、网页信息", "信息检索", "细节定位、信息匹配、条件筛选", "找不到定位词、忽略限制条件、误选相似信息", "快速扫读、题干关键词、原文定位、排除干扰"],
  ["阅读理解B篇", "24-27，约10分", "记叙文、人物故事", "情节理解、人物分析", "事件发展、人物情感、写作目的、推理判断", "只看表层情节、不理解人物变化、不懂主题", "情节线、情感线、人物行为-心理推断"],
  ["阅读理解C篇", "28-31，约10分", "说明文、科普文、研究类文本", "信息整合、逻辑分析", "实验过程、因果关系、概念解释、推理判断、词义猜测", "长难句卡住、因果链断裂、看不懂研究结论", "段落功能、因果链、实验类文章结构、长难句拆解"],
  ["阅读理解D篇", "32-35，约10分", "议论文、观点类、社会现象", "高阶思维、观点判断", "作者态度、主旨大意、论证结构、观点推断", "不会区分作者观点和他人观点、不懂让步转折", "论点-论据-结论、态度词、转折让步、段落主旨"],
  ["七选五", "36-40，约12.5分", "说明文、议论文、方法建议类", "语篇衔接", "段首主题句、段中承接句、段尾总结句、代词指代、逻辑关系、词汇复现", "只看单句、不看上下文、忽略指代和逻辑词", "空前空后分析、复现词、代词链、逻辑连接词"],
  ["完形填空", "41-55，约15分", "夹叙夹议、记叙文", "语篇理解、词义辨析", "动词链、名词复现、形容词情感、上下文逻辑、主题升华", "脱离语境背词义、不会看前后照应、不懂情感变化", "先通读、动作链、情感线、复现线、选项辨析"],
  ["语法填空", "56-65，约15分", "短文语境", "语言准确性", "谓语时态语态、非谓语、从句、词性转换、冠词、介词、代词、连词、比较级", "不判断句子成分、谓语非谓语混淆、词性变化错误", "句子成分分析、空格分类、固定搭配、语法专题训练"],
  ["应用文写作", "约15分", "通知、邀请、建议信、投稿、报道、倡议等", "交际表达", "内容要点、格式、语气得体、逻辑衔接、准确表达", "要点遗漏、套话空泛、句子错误、语气不符合情境", "审题三问：写给谁、写什么、为什么写；功能句积累"],
  ["读后续写", "约25分", "记叙文续写", "综合读写、情节创造", "情节合理、人物心理、动作描写、冲突解决、主题升华、语言衔接", "情节跑偏、人物性格不一致、主题弱、语言堆砌", "原文线索提取、情节四步法、动作心理描写、主题句训练"]
];

const BLUEPRINT_DETAIL_ROWS = [
  ["21", "阅读理解", "2.5", "应用文", "人与社会", "信息获取", "细节定位", "基础", "易", "A", "定位失败/忽略限制条件", "应用文定位训练"],
  ["28", "阅读理解", "2.5", "说明文", "人与自然", "推理判断", "因果推断", "中等", "中", "C", "因果链不清/同义替换不识别", "说明文因果链训练"],
  ["34", "阅读理解", "2.5", "议论文", "人与社会", "主旨理解", "段落大意", "较高", "难", "D", "只看细节/不会概括", "议论文结构训练"],
  ["37", "七选五", "2.5", "说明文", "人与自我", "语篇衔接", "代词指代", "中等", "中", "G", "忽略this/it/they指代", "指代链训练"],
  ["44", "完形填空", "1", "记叙文", "人与自我", "词汇语境", "动词辨析", "中等", "中", "B", "脱离上下文选词", "动作链训练"],
  ["58", "语法填空", "1.5", "说明文", "人与自然", "语法运用", "非谓语动词", "中等", "中", "to protect", "谓语/非谓语混淆", "非谓语专题训练"],
  ["写作1", "应用文", "15", "通知", "人与社会", "交际写作", "内容完整+语言得体", "综合", "中", "-", "要点遗漏/格式错误", "通知类模板+仿写"],
  ["写作2", "读后续写", "25", "记叙文", "人与自我", "综合读写", "情节推进+主题升华", "综合", "较高", "-", "情节跑偏/主题弱/语言错误多", "情节四步法+动作心理描写"]
];

let state = {};
let currentView = "dashboard";
const app = document.querySelector("#app");

const api = async (url, options = {}) => {
  const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  if (!res.ok) throw new Error((await res.json()).error || "请求失败");
  return res.json();
};
const post = (url, data) => api(url, { method: "POST", body: JSON.stringify(data) });
const put = (url, data) => api(url, { method: "PUT", body: JSON.stringify(data) });
const del = (url) => api(url, { method: "DELETE" });
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[s]));

function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function nameBy(list, id) {
  return list.find((x) => Number(x.id) === Number(id))?.name || "";
}

function topicById(id) {
  return state.topics.find((x) => Number(x.id) === Number(id));
}

function topicLabel(topic) {
  if (!topic) return "";
  if (topic.name === "阅读理解") return "阅读理解";
  return topic.name;
}

function questionTypeName(topicName) {
  if (topicName === "阅读理解") return "阅读";
  if (topicName === "应用文写作") return "应用文";
  return topicName;
}

function topicOptionList(selected, empty = "请选择") {
  return `<option value="">${empty}</option>${state.topics.map((topic) => `<option value="${topic.id}" ${Number(selected) === Number(topic.id) ? "selected" : ""}>${escapeHtml(questionTypeName(topic.name))}</option>`).join("")}`;
}

function topicIdByName(topicName) {
  return state.topics.find((topic) => topic.name === topicName)?.id || "";
}

function questionBankTypes() {
  const detailed = QUESTION_BANK_TYPE_DEFS
    .map((type) => ({ ...type, topicId: topicIdByName(type.topicName) }))
    .filter((type) => type.topicId);
  const coveredTopicNames = new Set(QUESTION_BANK_TYPE_DEFS.map((type) => type.topicName));
  const rest = state.topics
    .filter((topic) => !coveredTopicNames.has(topic.name))
    .map((topic) => {
      const blueprint = blueprintForTopic(topic.id);
      return {
        key: `topic-${topic.id}`,
        label: questionTypeName(topic.name),
        topicName: topic.name,
        topicId: topic.id,
        textTypes: blueprint.textTypes,
        points: blueprint.points
      };
    });
  return [...detailed, ...rest];
}

function questionBankTypeByKey(key) {
  return questionBankTypes().find((type) => type.key === key) || questionBankTypes()[0];
}

function questionBankTypeForQuestion(item = {}) {
  if (!item.topic_id) return questionBankTypes()[0]?.key || "";
  const topicName = nameBy(state.topics, item.topic_id);
  if (topicName === "听力") {
    if (item.text_type === "长对话") return "listening-long";
    if (item.text_type === "独白") return "listening-monologue";
    return "listening-short";
  }
  if (topicName === "阅读理解") {
    if (["记叙文", "人物故事"].includes(item.text_type)) return "reading-b";
    if (["说明文", "科普文", "研究类文本"].includes(item.text_type)) return "reading-c";
    if (["议论文", "观点类文本", "社会现象"].includes(item.text_type)) return "reading-d";
    return "reading-a";
  }
  return `topic-${item.topic_id || state.topics[0]?.id || ""}`;
}

function questionBankTypeOptions(selected, empty = "请选择") {
  return `<option value="">${empty}</option>${questionBankTypes().map((type) => `<option value="${type.key}" ${type.key === selected ? "selected" : ""}>${escapeHtml(type.label)}</option>`).join("")}`;
}

function questionBankBlueprint(key) {
  const type = questionBankTypeByKey(key);
  return type || { textTypes: [], points: {} };
}

function questionBankDisplayName(question) {
  return questionBankTypeByKey(questionBankTypeForQuestion(question))?.label || questionTypeName(nameBy(state.topics, question.topic_id));
}

function blueprintForTopic(topicId) {
  const label = topicLabel(topicById(topicId));
  return QUESTION_TYPE_BLUEPRINTS[label] || QUESTION_TYPE_BLUEPRINTS["阅读理解"];
}

function valueOptions(values, selected, empty = "请选择") {
  return `<option value="">${empty}</option>${values.map((value) => `<option value="${escapeHtml(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(value)}</option>`).join("")}`;
}

function primaryPointOptions(topicId, selected) {
  return valueOptions(Object.keys(blueprintForTopic(topicId).points), selected);
}

function secondaryPointOptions(topicId, primaryPoint, selected) {
  const blueprint = blueprintForTopic(topicId);
  const firstPrimary = primaryPoint || Object.keys(blueprint.points)[0] || "";
  return valueOptions(blueprint.points[firstPrimary] || [], selected);
}

function textTypeOptions(topicId, selected) {
  return valueOptions(blueprintForTopic(topicId).textTypes, selected);
}

function textTypeOptionsForQuestionType(key, selected) {
  return valueOptions(questionBankBlueprint(key).textTypes, selected);
}

function primaryPointOptionsForQuestionType(key, selected) {
  return valueOptions(Object.keys(questionBankBlueprint(key).points), selected);
}

function secondaryPointOptionsForQuestionType(key, primaryPoint, selected) {
  const blueprint = questionBankBlueprint(key);
  const firstPrimary = primaryPoint || Object.keys(blueprint.points)[0] || "";
  return valueOptions(blueprint.points[firstPrimary] || [], selected);
}

function kpName(id) {
  return nameBy(state.knowledgePoints, id) || "未指定";
}

function optionList(list, selected, empty = "请选择") {
  return `<option value="">${empty}</option>${list.map((x) => `<option value="${x.id}" ${Number(selected) === Number(x.id) ? "selected" : ""}>${escapeHtml(x.name)}</option>`).join("")}`;
}

function tagGroupsForTopic(topicId) {
  const topicName = topicById(topicId)?.name || "阅读理解";
  return EXAM_TAGS.find((item) => item.topic === topicName)?.groups || [];
}

function flatTagsForTopic(topicId) {
  return tagGroupsForTopic(topicId).flatMap(([group, tags]) => [group, ...tags]);
}

function renderLogin() {
  app.innerHTML = `<main class="login"><form class="login-panel" id="loginForm">
    <h1>高考英语诊断训练系统</h1>
    <p>老师端 MVP，本地账号 teacher / teacher123</p>
    <div class="grid">
      <label>用户名<input name="username" value="teacher" required></label>
      <label>密码<input name="password" type="password" value="teacher123" required></label>
      <button class="primary">登录</button>
    </div>
  </form></main>`;
  document.querySelector("#loginForm").onsubmit = async (event) => {
    event.preventDefault();
    await post("/api/login", formData(event.target));
    localStorage.setItem("teacherLoggedIn", "1");
    await load();
  };
}

async function load() {
  state = await api("/api/bootstrap");
  renderShell();
}

function renderShell() {
  app.innerHTML = `<div class="shell">
    <aside class="sidebar">
      <div class="brand">高考英语<br>诊断与靶向训练</div>
      <nav class="nav">${views.map(([key, label]) => `<button data-view="${key}" class="${currentView === key ? "active" : ""}">${label}</button>`).join("")}</nav>
    </aside>
    <main class="main">
      <div class="topbar">
        <div><h1>${views.find(([key]) => key === currentView)[1]}</h1><p>第一阶段 MVP：规则筛题、快速录入、打印导出。</p></div>
        <button id="logout">退出</button>
      </div>
      <div id="view"></div>
    </main>
  </div>`;
  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.onclick = () => {
      currentView = btn.dataset.view;
      renderShell();
    };
  });
  document.querySelector("#logout").onclick = () => {
    localStorage.removeItem("teacherLoggedIn");
    renderLogin();
  };
  renderView();
}

function renderView() {
  const map = { dashboard, students, knowledge, tagLibrary, blueprint, questions, weaknesses, practice, results };
  document.querySelector("#view").innerHTML = map[currentView]();
  bindView();
}

function dashboard() {
  return `<section class="stat-grid">
    ${stat("学生", state.students.length)}
    ${stat("能力点", state.knowledgePoints.length)}
    ${stat("题目", state.questions.length)}
    ${stat("训练包", state.practiceSets.length)}
  </section>
  <section class="panel"><h2>七大专题</h2><div class="actions">${state.topics.map((t) => `<span class="tag">${escapeHtml(t.name)}</span>`).join("")}</div></section>
  <section class="panel"><h2>标签体系</h2><p class="muted">已内置听力、阅读理解、七选五、完形填空、语法填空、应用文写作、读后续写的一级/二级考点标签，题目录入时可直接点击添加。</p></section>`;
}

function stat(label, value) {
  return `<div class="stat"><span class="muted">${label}</span><strong>${value}</strong></div>`;
}

function students() {
  return `<section class="panel"><h2>新增 / 编辑学生</h2>${studentForm()}</section>${studentTable()}`;
}

function studentForm(item = {}) {
  return `<form id="studentForm" class="grid cols-4">
    <input type="hidden" name="id" value="${item.id || ""}">
    <label>姓名<input name="name" value="${escapeHtml(item.name || "")}" required></label>
    <label>年级<input name="grade" value="${escapeHtml(item.grade || "高三")}"></label>
    <label>学校<input name="school" value="${escapeHtml(item.school || "")}"></label>
    <label>目标分数<input name="target_score" type="number" value="${item.target_score || ""}"></label>
    <label>当前分数<input name="current_score" type="number" value="${item.current_score || ""}"></label>
    <label>目标考试时间<input name="target_exam_date" type="date" value="${item.target_exam_date || ""}"></label>
    <label>基础学情备注<textarea name="notes">${escapeHtml(item.notes || "")}</textarea></label>
    <div class="actions"><button class="primary">保存学生</button><button type="button" data-reset>清空</button></div>
  </form>`;
}

function studentTable() {
  return table(["姓名", "年级", "学校", "当前/目标", "目标考试", "备注", "操作"], state.students.map((s) => [
    s.name, s.grade, s.school, `${s.current_score || 0} / ${s.target_score || 0}`, s.target_exam_date || "", s.notes || "", rowActions("student", s.id)
  ]));
}

function knowledge() {
  return `<section class="panel"><h2>知识点管理</h2>${kpForm()}</section>${table(["专题", "父级", "知识点", "说明", "操作"], state.knowledgePoints.map((k) => [
    nameBy(state.topics, k.topic_id), kpName(k.parent_id), k.name, k.description || "", rowActions("kp", k.id)
  ]))}`;
}

function kpForm(item = {}) {
  return `<form id="kpForm" class="grid cols-4">
    <input type="hidden" name="id" value="${item.id || ""}">
    <label>专题<select name="topic_id" required>${optionList(state.topics, item.topic_id)}</select></label>
    <label>父级知识点<select name="parent_id">${optionList(state.knowledgePoints.filter((x) => x.id !== item.id), item.parent_id, "无父级")}</select></label>
    <label>名称<input name="name" value="${escapeHtml(item.name || "")}" required></label>
    <label>说明<input name="description" value="${escapeHtml(item.description || "")}"></label>
    <div class="actions"><button class="primary">保存知识点</button><button type="button" data-reset>清空</button></div>
  </form>`;
}

function tagLibrary() {
  return `<section class="panel"><h2>内置考点标签</h2><p class="muted">一级标签用于归类，二级标签用于题目、薄弱点和错因画像。写作专题已拆为应用文写作和读后续写。</p></section>
  <section class="tag-library">${EXAM_TAGS.map((topic) => `<article class="tag-topic">
    <h2>${topic.topic}</h2>
    ${topic.groups.map(([group, tags]) => `<div class="tag-group"><strong>${group}</strong><div>${tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div></div>`).join("")}
  </article>`).join("")}</section>
  <section class="panel"><h2>题库 Excel 表头建议</h2><p class="muted">后续做批量导入时，可先按下面列名准备题库表。</p><div class="copy-box">${QUESTION_EXCEL_HEADERS.join(" | ")}</div></section>`;
}

function blueprint() {
  return `<section class="panel">
    <h2>高考英语双向细目表总框架</h2>
    <p class="muted">这张表用于老师从试卷结构反推能力、考点、错因和训练方向。MVP 阶段先作为内置参考，后续可继续发展为组卷蓝图和学情诊断规则。</p>
  </section>
  ${matrixTable(["模块", "题号/分值", "考查载体", "一级能力", "二级考点", "常见错因", "训练方向"], BLUEPRINT_FRAMEWORK)}
  <section class="panel blueprint-note">
    <h2>命题趋势说明</h2>
    <p>新课标卷强化阅读和写作：阅读部分满分提高到 50 分，写作部分提高到 40 分，完形填空满分下降到 15 分；读后续写要求学生在阅读材料基础上续写两段，考查综合读写能力。</p>
  </section>
  <section class="panel">
    <h2>适合建题库的双向细目表</h2>
    <p class="muted">系统录题时建议按“题号、题型、文本体裁、主题语境、一级考点、二级考点、能力层级、错因标签、补救资源”保存，后续学生画像和自动组题会更准。</p>
  </section>
  ${matrixTable(["题号", "题型", "分值", "文本体裁", "主题语境", "一级考点", "二级考点", "能力层级", "难度", "正确答案", "错因标签", "补救资源"], BLUEPRINT_DETAIL_ROWS)}
  <section class="panel">
    <h2>Excel 表头</h2>
    <p class="muted">批量导入题库时建议使用以下表头。当前 MVP 先提供录入规范，下一步可加入 Excel/CSV 导入。</p>
    <div class="copy-box">${QUESTION_EXCEL_HEADERS.join(" | ")}</div>
  </section>`;
}

function questions() {
  return `<section class="panel"><h2>题目录入</h2>${questionForm()}</section>
  <section class="panel"><h2>题目筛选</h2>${questionFilters()}</section>
  ${questionTable(filteredQuestions())}`;
}

function questionForm(item = {}) {
  const questionTypeKey = questionBankTypeForQuestion(item);
  const questionType = questionBankTypeByKey(questionTypeKey);
  const topicId = item.topic_id || questionType?.topicId || state.topics[0]?.id || "";
  const textType = item.text_type || questionType?.textTypes[0] || "";
  const primaryPoint = item.primary_point || Object.keys(questionBankBlueprint(questionTypeKey).points)[0] || "";
  return `<form id="questionForm" class="grid cols-3">
    <input type="hidden" name="id" value="${item.id || ""}">
    <input type="hidden" name="knowledge_point_id" value="">
    <input type="hidden" name="grade" value="">
    <input type="hidden" name="topic_id" value="${topicId}">
    <label>题型<select name="question_type_key" required>${questionBankTypeOptions(questionTypeKey)}</select></label>
    <label>主题语境<select name="theme_context">${valueOptions(["人与自我", "人与社会", "人与自然"], item.theme_context)}</select></label>
    <label>话题<input name="subtopic" value="${escapeHtml(item.subtopic || "")}" placeholder="如校园生活、科技发展、环境保护"></label>
    <label>文本类型<select name="text_type">${textTypeOptionsForQuestionType(questionTypeKey, textType)}</select></label>
    <label>一级考点<select name="primary_point">${primaryPointOptionsForQuestionType(questionTypeKey, primaryPoint)}</select></label>
    <label>二级考点<select name="secondary_point">${secondaryPointOptionsForQuestionType(questionTypeKey, primaryPoint, item.secondary_point)}</select></label>
    <label>难度<select name="difficulty"><option ${item.difficulty === "基础" ? "selected" : ""}>基础</option><option ${item.difficulty === "中档" ? "selected" : ""}>中档</option><option ${item.difficulty === "拔高" ? "selected" : ""}>拔高</option></select></label>
    <label>来源<input name="source" value="${escapeHtml(item.source || "")}"></label>
    <label>标签<input name="tags" value="${escapeHtml((item.tags || []).join("，"))}" placeholder="点击下方标签自动追加，也可手动输入"></label>
    <div class="panel tag-picker"><h2>快速标签</h2>${tagPicker(topicId)}</div>
    <label>文本材料<textarea name="material">${escapeHtml(item.material || "")}</textarea></label>
    <label>题干<textarea name="stem" required>${escapeHtml(item.stem || "")}</textarea></label>
    <label>选项<textarea name="options" placeholder="每行一个选项">${escapeHtml((item.options || []).join("\n"))}</textarea></label>
    <label>答案<input name="answer" value="${escapeHtml(item.answer || "")}"></label>
    <label>解析<textarea name="explanation">${escapeHtml(item.explanation || "")}</textarea></label>
    <label>是否审核<select name="is_reviewed"><option value="1" ${item.is_reviewed ? "selected" : ""}>已审核</option><option value="" ${!item.is_reviewed ? "selected" : ""}>未审核</option></select></label>
    <div class="actions"><button class="primary">保存题目</button><button type="button" data-reset>清空</button></div>
  </form>`;
}

function tagPicker(topicId) {
  const groups = tagGroupsForTopic(topicId);
  return groups.map(([group, tags]) => `<div class="tag-group"><strong>${group}</strong><div>
    <button type="button" class="tag-button parent-tag" data-tag="${group}">${group}</button>
    ${tags.map((tag) => `<button type="button" class="tag-button" data-tag="${tag}">${tag}</button>`).join("")}
  </div></div>`).join("");
}

function questionFilters() {
  const filterQuestionType = state.filterQuestionType || "";
  return `<form id="questionFilter" class="grid cols-4">
    <label>题型<select name="questionType">${questionBankTypeOptions(filterQuestionType, "全部")}</select></label>
    <label>一级考点<input name="primaryPoint" value="${escapeHtml(state.filterPrimaryPoint || "")}" placeholder="如 细节理解能力"></label>
    <label>二级考点<input name="secondaryPoint" value="${escapeHtml(state.filterSecondaryPoint || "")}" placeholder="如 时间、地点"></label>
    <label>难度<select name="difficulty"><option value="">全部</option><option ${state.filterDifficulty === "基础" ? "selected" : ""}>基础</option><option ${state.filterDifficulty === "中档" ? "selected" : ""}>中档</option><option ${state.filterDifficulty === "拔高" ? "selected" : ""}>拔高</option></select></label>
    <label>主题 / 话题 / 文本类型 / 标签<input name="keyword" value="${escapeHtml(state.filterKeyword || "")}" placeholder="输入关键词"></label>
    <div class="actions"><button class="primary">筛选</button><button type="button" id="clearFilter">清空</button></div>
  </form>`;
}

function filteredQuestions() {
  return state.questions.filter((q) => {
    const keyword = state.filterKeyword || "";
    return (!state.filterQuestionType || questionBankTypeForQuestion(q) === state.filterQuestionType)
      && (!state.filterPrimaryPoint || String(q.primary_point || "").includes(state.filterPrimaryPoint))
      && (!state.filterSecondaryPoint || String(q.secondary_point || "").includes(state.filterSecondaryPoint))
      && (!state.filterDifficulty || q.difficulty === state.filterDifficulty)
      && (!keyword || [q.theme_context, q.subtopic, q.text_type, q.primary_point, q.secondary_point, q.source, q.stem, ...(q.tags || [])].join(" ").includes(keyword));
  });
}

function questionTable(list) {
  return table(["题型", "主题语境", "话题", "文本类型", "一级考点", "二级考点", "难度", "题干", "标签", "来源", "审核", "操作"], list.map((q) => [
    questionBankDisplayName(q), q.theme_context || "", q.subtopic || "", q.text_type || "", q.primary_point || "", q.secondary_point || "", q.difficulty || "", q.stem,
    (q.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join(""), q.source || "", q.is_reviewed ? "<span class='ok'>已审核</span>" : "<span class='warn'>未审核</span>", rowActions("question", q.id)
  ]));
}

function weaknesses() {
  return `<section class="panel"><h2>添加薄弱点</h2>${weaknessForm()}</section>
  ${studentWeaknessCards()}
  ${weaknessPointLibrary()}`;
}

function studentWeaknessCards() {
  if (!state.students.length) {
    return `<section class="panel"><p class="muted">暂无学生，请先到学生管理中添加学生。</p></section>`;
  }
  return `<section class="student-weakness-list">${state.students.map((student) => {
    const items = state.weaknesses.filter((w) => Number(w.student_id) === Number(student.id));
    return `<article class="student-weakness-card">
      <div class="student-weakness-head">
        <div>
          <h2>${escapeHtml(student.name)}</h2>
          <p>${escapeHtml(student.school || "")}${student.grade ? ` · ${escapeHtml(student.grade)}` : ""} · 目标 ${student.target_score || 0} / 当前 ${student.current_score || 0}</p>
        </div>
        <button type="button" class="primary add-weakness-btn" data-add-weakness="${student.id}">+ 添加薄弱点</button>
      </div>
      ${items.length ? studentWeaknessTable(items) : `<p class="muted">还没有记录薄弱点，点击学生姓名右侧的 + 添加薄弱点开始建立画像。</p>`}
      ${items.length ? homeworkChecklist(student, items) : ""}
    </article>`;
  }).join("")}</section>`;
}

function studentWeaknessTable(items) {
  return table(["题型", "一级考点", "二级考点", "程度", "错因", "巩固题型", "备注", "操作"], items.map((w) => [
    questionTypeName(nameBy(state.topics, w.topic_id)), w.primary_point || "", w.secondary_point || "", w.level, w.cause || "", consolidationName(w.consolidation_type), w.teacher_note || "", rowActions("weakness", w.id)
  ]));
}

function homeworkChecklist(student, items) {
  const list = items.map((w) => `<li>${escapeHtml(questionTypeName(nameBy(state.topics, w.topic_id)))} · ${escapeHtml(w.primary_point || "未指定")} · ${escapeHtml(w.secondary_point || "未指定")} → 巩固：${escapeHtml(consolidationName(w.consolidation_type) || questionTypeName(nameBy(state.topics, w.topic_id)))}</li>`).join("");
  const ids = items.map((w) => w.id).join(",");
  return `<div class="homework-list">
    <div>
      <strong>作业清单</strong>
      <ol>${list}</ol>
    </div>
    <button type="button" class="primary" data-build-homework="${student.id}" data-weakness-ids="${ids}">生成题目巩固</button>
  </div>`;
}

function weaknessForm(item = {}) {
  const topicId = item.topic_id || state.topics[0]?.id || "";
  const primaryPoint = item.primary_point || Object.keys(blueprintForTopic(topicId).points)[0] || "";
  return `<form id="weaknessForm" class="grid cols-3">
    <input type="hidden" name="id" value="${item.id || ""}">
    <input type="hidden" name="knowledge_point_id" value="">
    <label>学生<select name="student_id" required>${optionList(state.students, item.student_id)}</select></label>
    <label>题型<select name="topic_id" required>${topicOptionList(topicId)}</select></label>
    <label>一级考点<select name="primary_point">${primaryPointOptions(topicId, primaryPoint)}</select></label>
    <label>二级考点<select name="secondary_point">${secondaryPointOptions(topicId, primaryPoint, item.secondary_point)}</select></label>
    <label>薄弱程度<select name="level"><option ${item.level === "轻度" ? "selected" : ""}>轻度</option><option ${item.level === "中度" ? "selected" : ""}>中度</option><option ${item.level === "重度" ? "selected" : ""}>重度</option></select></label>
    <label>错因<input name="cause" value="${escapeHtml(item.cause || "")}" placeholder="可使用标签：定位失败、长难句障碍、同义替换失败"></label>
    <label>巩固题型<select name="consolidation_type">${topicOptionList(item.consolidation_type || topicId, "请选择")}</select></label>
    <label>老师备注<input name="teacher_note" value="${escapeHtml(item.teacher_note || "")}"></label>
    <div class="actions"><button class="primary">保存薄弱点</button><button type="button" data-reset>清空</button></div>
  </form>`;
}

function consolidationName(topicId) {
  return topicId ? questionTypeName(nameBy(state.topics, topicId)) : "";
}

function weaknessPointLibrary() {
  return `<section class="panel"><h2>考点标签</h2><p class="muted">点击下面的二级考点，可自动填入上方薄弱点表单。一个学生可以连续保存多条薄弱点画像。</p></section>
  <section class="tag-library">${state.topics.map((topic) => {
    const blueprint = blueprintForTopic(topic.id);
    return `<article class="tag-topic">
      <h2>${escapeHtml(questionTypeName(topic.name))}</h2>
      ${Object.entries(blueprint.points).map(([primary, secondaryList]) => `<div class="tag-group"><strong><button type="button" class="tag-button parent-tag" data-weak-topic="${topic.id}" data-weak-primary="${escapeHtml(primary)}" data-weak-secondary="">${escapeHtml(primary)}</button></strong><div>
        ${secondaryList.map((secondary) => `<button type="button" class="tag-button" data-weak-topic="${topic.id}" data-weak-primary="${escapeHtml(primary)}" data-weak-secondary="${escapeHtml(secondary)}">${escapeHtml(secondary)}</button>`).join("")}
      </div></div>`).join("")}
    </article>`;
  }).join("")}</section>`;
}

function practice() {
  return `<section class="panel"><h2>自动生成训练包</h2>${practiceForm()}</section>${table(["标题", "学生", "题量", "建议", "生成时间", "导出", "操作"], state.practiceSets.map((p) => [
    p.title, nameBy(state.students, p.student_id), p.questions.length, p.suggestion || "", p.created_at,
    `<div class="actions"><button data-export="${p.id}:student">学生版</button><button data-export="${p.id}:answer">答案版</button><button data-export="${p.id}:teacher">解析版</button></div>`, rowActions("practice", p.id)
  ]))}`;
}

function practiceForm() {
  const selectedStudent = state.pendingPracticeStudentId || state.students[0]?.id || "";
  const selectedWeaknessIds = new Set((state.pendingPracticeWeaknessIds || []).map(String));
  const options = state.weaknesses.map((w) => `<label><input type="checkbox" name="weakness_ids" value="${w.id}" ${selectedWeaknessIds.has(String(w.id)) ? "checked" : ""}> ${escapeHtml(nameBy(state.students, w.student_id))} - ${escapeHtml(questionTypeName(nameBy(state.topics, w.topic_id)))} - ${escapeHtml(w.primary_point || "")} - ${escapeHtml(w.secondary_point || "")} - ${escapeHtml(w.level)}</label>`).join("");
  return `<form id="practiceForm" class="grid">
    <div class="grid cols-3">
      <label>学生<select name="student_id" required>${optionList(state.students, selectedStudent)}</select></label>
      <label>训练包标题<input name="title" value="${escapeHtml(state.pendingPracticeTitle || "")}" placeholder="留空自动生成"></label>
      <label>题量<input name="question_count" type="number" value="10"></label>
    </div>
    <div class="panel"><h2>选择薄弱点</h2><div class="grid cols-2">${options || "<p class='muted'>暂无薄弱点，请先添加。</p>"}</div></div>
    <button class="primary">生成训练包</button>
  </form>`;
}

function results() {
  return `<section class="panel"><h2>录入训练结果</h2>${resultForm()}</section>${table(["训练包", "学生", "得分", "正确率", "错题", "下一步建议", "时间"], state.results.map((r) => [
    state.practiceSets.find((p) => p.id === r.practice_set_id)?.title || "", nameBy(state.students, r.student_id), r.score, `${r.accuracy}%`, (r.wrong_question_ids || []).join("，"), r.next_suggestion || "", r.created_at
  ]))}`;
}

function resultForm() {
  return `<form id="resultForm" class="grid cols-3">
    <label>训练包<select name="practice_set_id" required>${optionList(state.practiceSets.map((p) => ({ id: p.id, name: p.title })))}</select></label>
    <label>学生<select name="student_id" required>${optionList(state.students)}</select></label>
    <label>得分<input name="score" type="number"></label>
    <label>正确率 %<input name="accuracy" type="number"></label>
    <label>错题 ID<input name="wrong_question_ids" placeholder="如 1，3，8"></label>
    <label>下一步建议<input name="next_suggestion"></label>
    <button class="primary">保存结果</button>
  </form>`;
}

function table(headers, rows) {
  return `<section class="table-wrap"><table><thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.map((r) => `<tr>${r.map((c) => `<td>${c ?? ""}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${headers.length}" class="muted">暂无数据</td></tr>`}</tbody></table></section>`;
}

function matrixTable(headers, rows) {
  return `<section class="table-wrap matrix-table"><table><thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></section>`;
}

function rowActions(type, id) {
  return `<div class="actions"><button data-edit="${type}:${id}">编辑</button><button class="danger" data-delete="${type}:${id}">删除</button></div>`;
}

function bindView() {
  const bind = (selector, fn) => {
    const el = document.querySelector(selector);
    if (el) el.onsubmit = fn;
  };
  bind("#studentForm", saveStudent);
  bind("#kpForm", saveKp);
  bind("#questionForm", saveQuestion);
  bind("#weaknessForm", saveWeakness);
  bind("#practiceForm", savePractice);
  bind("#resultForm", saveResult);
  bind("#questionFilter", filterQuestions);
  document.querySelectorAll("[data-reset]").forEach((btn) => btn.onclick = renderView);
  document.querySelectorAll("[data-delete]").forEach((btn) => btn.onclick = handleDelete);
  document.querySelectorAll("[data-edit]").forEach((btn) => btn.onclick = handleEdit);
  document.querySelectorAll("[data-tag]").forEach((btn) => btn.onclick = appendTag);
  document.querySelectorAll("[data-weak-topic]").forEach((btn) => btn.onclick = applyWeaknessPoint);
  document.querySelectorAll("[data-add-weakness]").forEach((btn) => btn.onclick = startAddWeakness);
  document.querySelectorAll("[data-build-homework]").forEach((btn) => btn.onclick = buildHomework);
  document.querySelectorAll("[data-export]").forEach((btn) => btn.onclick = () => {
    const [id, type] = btn.dataset.export.split(":");
    window.open(`/api/practice-sets/${id}/export?type=${type}`, "_blank");
  });
  const clear = document.querySelector("#clearFilter");
  if (clear) clear.onclick = () => {
    state.filterTopic = state.filterQuestionType = state.filterKp = state.filterPrimaryPoint = state.filterSecondaryPoint = state.filterDifficulty = state.filterKeyword = "";
    renderView();
  };
  const questionTypeSelect = document.querySelector("#questionForm select[name='question_type_key']");
  if (questionTypeSelect) {
    questionTypeSelect.onchange = () => {
      const type = questionBankTypeByKey(questionTypeSelect.value);
      const topicInput = document.querySelector("#questionForm input[name='topic_id']");
      const textTypeSelect = document.querySelector("#questionForm select[name='text_type']");
      const primarySelect = document.querySelector("#questionForm select[name='primary_point']");
      const secondarySelect = document.querySelector("#questionForm select[name='secondary_point']");
      topicInput.value = type.topicId;
      textTypeSelect.innerHTML = textTypeOptionsForQuestionType(questionTypeSelect.value, "");
      primarySelect.innerHTML = primaryPointOptionsForQuestionType(questionTypeSelect.value, "");
      const firstPrimary = primarySelect.value;
      secondarySelect.innerHTML = secondaryPointOptionsForQuestionType(questionTypeSelect.value, firstPrimary, "");
      document.querySelector(".tag-picker").innerHTML = `<h2>快速标签</h2>${tagPicker(type.topicId)}`;
      document.querySelectorAll("[data-tag]").forEach((btn) => btn.onclick = appendTag);
    };
  }
  const primarySelect = document.querySelector("#questionForm select[name='primary_point']");
  if (primarySelect) {
    primarySelect.onchange = () => {
      const currentType = document.querySelector("#questionForm select[name='question_type_key']").value;
      document.querySelector("#questionForm select[name='secondary_point']").innerHTML = secondaryPointOptionsForQuestionType(currentType, primarySelect.value, "");
    };
  }
  bindPointSelectors("#weaknessForm");
}

function bindPointSelectors(formSelector) {
  const form = document.querySelector(formSelector);
  if (!form) return;
  const topicSelect = form.querySelector("select[name='topic_id']");
  const primarySelect = form.querySelector("select[name='primary_point']");
  const secondarySelect = form.querySelector("select[name='secondary_point']");
  if (topicSelect && primarySelect && secondarySelect) {
    topicSelect.onchange = () => {
      primarySelect.innerHTML = primaryPointOptions(topicSelect.value, "");
      secondarySelect.innerHTML = secondaryPointOptions(topicSelect.value, primarySelect.value, "");
      const consolidation = form.querySelector("select[name='consolidation_type']");
      if (consolidation && !consolidation.value) consolidation.value = topicSelect.value;
    };
    primarySelect.onchange = () => {
      secondarySelect.innerHTML = secondaryPointOptions(topicSelect.value, primarySelect.value, "");
    };
  }
}

function applyWeaknessPoint(event) {
  const form = document.querySelector("#weaknessForm");
  if (!form) return;
  const topicId = event.currentTarget.dataset.weakTopic;
  const primary = event.currentTarget.dataset.weakPrimary;
  const secondary = event.currentTarget.dataset.weakSecondary;
  const topicSelect = form.querySelector("select[name='topic_id']");
  const primarySelect = form.querySelector("select[name='primary_point']");
  const secondarySelect = form.querySelector("select[name='secondary_point']");
  topicSelect.value = topicId;
  primarySelect.innerHTML = primaryPointOptions(topicId, primary);
  primarySelect.value = primary;
  secondarySelect.innerHTML = secondaryPointOptions(topicId, primary, secondary);
  if (secondary) secondarySelect.value = secondary;
  const consolidation = form.querySelector("select[name='consolidation_type']");
  if (consolidation && !consolidation.value) consolidation.value = topicId;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startAddWeakness(event) {
  const form = document.querySelector("#weaknessForm");
  if (!form) return;
  form.outerHTML = weaknessForm({ student_id: event.currentTarget.dataset.addWeakness });
  bindView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildHomework(event) {
  const studentId = event.currentTarget.dataset.buildHomework;
  const weaknessIds = event.currentTarget.dataset.weaknessIds.split(",").filter(Boolean);
  const studentName = nameBy(state.students, studentId);
  state.pendingPracticeStudentId = studentId;
  state.pendingPracticeWeaknessIds = weaknessIds;
  state.pendingPracticeTitle = `${studentName} 薄弱点巩固作业`;
  currentView = "practice";
  renderShell();
}

function appendTag(event) {
  const input = document.querySelector("#questionForm input[name='tags']");
  const tag = event.currentTarget.dataset.tag;
  const tags = input.value.split(/[,，、]/).map((x) => x.trim()).filter(Boolean);
  if (!tags.includes(tag)) tags.push(tag);
  input.value = tags.join("，");
}

async function saveStudent(event) {
  event.preventDefault();
  const data = formData(event.target);
  data.id ? await put(`/api/students/${data.id}`, data) : await post("/api/students", data);
  await load();
}

async function saveKp(event) {
  event.preventDefault();
  const data = formData(event.target);
  data.id ? await put(`/api/knowledge-points/${data.id}`, data) : await post("/api/knowledge-points", data);
  await load();
}

async function saveQuestion(event) {
  event.preventDefault();
  const data = formData(event.target);
  const type = questionBankTypeByKey(data.question_type_key);
  if (type) data.topic_id = type.topicId;
  delete data.question_type_key;
  data.id ? await put(`/api/questions/${data.id}`, data) : await post("/api/questions", data);
  await load();
}

async function saveWeakness(event) {
  event.preventDefault();
  const data = formData(event.target);
  data.id ? await put(`/api/weaknesses/${data.id}`, data) : await post("/api/weaknesses", data);
  await load();
}

async function savePractice(event) {
  event.preventDefault();
  const data = formData(event.target);
  data.weakness_ids = [...event.target.querySelectorAll("[name='weakness_ids']:checked")].map((x) => x.value);
  await post("/api/practice-sets", data);
  state.pendingPracticeStudentId = "";
  state.pendingPracticeWeaknessIds = [];
  state.pendingPracticeTitle = "";
  await load();
}

async function saveResult(event) {
  event.preventDefault();
  await post("/api/practice-results", formData(event.target));
  await load();
}

function filterQuestions(event) {
  event.preventDefault();
  const data = formData(event.target);
  state.filterQuestionType = data.questionType;
  state.filterTopic = "";
  state.filterKp = data.kp;
  state.filterPrimaryPoint = data.primaryPoint;
  state.filterSecondaryPoint = data.secondaryPoint;
  state.filterDifficulty = data.difficulty;
  state.filterKeyword = data.keyword;
  renderView();
}

async function handleDelete(event) {
  const [type, id] = event.target.dataset.delete.split(":");
  if (!confirm("确认删除这条记录吗？")) return;
  const urls = { student: "students", kp: "knowledge-points", question: "questions", weakness: "weaknesses", practice: "practice-sets" };
  await del(`/api/${urls[type]}/${id}`);
  await load();
}

function handleEdit(event) {
  const [type, id] = event.target.dataset.edit.split(":");
  const maps = {
    student: ["students", studentForm, "#studentForm"],
    kp: ["knowledgePoints", kpForm, "#kpForm"],
    question: ["questions", questionForm, "#questionForm"],
    weakness: ["weaknesses", weaknessForm, "#weaknessForm"]
  };
  const [key, form, selector] = maps[type];
  const item = state[key].find((x) => Number(x.id) === Number(id));
  document.querySelector(selector).outerHTML = form(item);
  bindView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

if (localStorage.getItem("teacherLoggedIn")) load().catch(renderLogin);
else renderLogin();
