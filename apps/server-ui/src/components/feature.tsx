export const creatFeature = (className?: string) => [
  {
    icon: <div className={`${className ?? ''} i-hugeicons:job-search`} />,
    title: '职位',
    description: '聚合各招聘平台的职位数据',
  },
];
