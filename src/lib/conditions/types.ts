export type ConditionGroup = {
  id: string;
  title: string;
  paragraphs?: string[];
  items: string[];
};

export type ConditionChapter = {
  id: string;
  title: string;
  summary: string;
  groups: ConditionGroup[];
};
