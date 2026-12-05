// 知识网列表：新建一张图时，在这里加一行并把 built 设为 true，
// 网页会自动加载 data/graph-<id>.js。
window.KG_GRAPH_LIST = [
  { id: "tau-tilting",   title: "τ-tilting 与 silting",     built: true  },
  { id: "brauer-gentle", title: "Brauer 图代数与 gentle 代数", built: true },
  { id: "derived",       title: "导出范畴与高阶结构",         built: true },
  { id: "ag-basic",      title: "代数几何基础",               built: true },
  { id: "ag",            title: "代数几何前沿（非交换几何）", built: true },
];

// 连线类型（颜色与名称）
window.KG_EDGE_TYPES = {
  generalize: { name: "推广",      color: "#2563eb" },
  equiv:      { name: "等价/双射", color: "#059669" },
  construct:  { name: "构造",      color: "#d97706" },
  tool:       { name: "工具/方法", color: "#7c3aed" },
  apply:      { name: "应用",      color: "#0891b2" },
  counter:    { name: "反例",      color: "#dc2626" },
};
