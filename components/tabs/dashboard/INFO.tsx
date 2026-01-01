type UserCell = {
  img: string;
  name: string;
};

type ChipCell = {
  type: 'Chip';
  label: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  className?: string;
};

type ScoreCell = {
  type: 'ScoreOutput';
  label: string;
  progressValue: number;
  variant: 'primary' | 'secondary';
  className?: string;
};

type ProgressCell = {
  type: 'ProgressBars';
  level: number;
};
export type DashInfo = {
  sun: UserCell;
  total: ChipCell;
  score: ScoreCell;
  Time: string;
  analysis: ProgressCell;
  startDate: string;
  generic: ChipCell;
};
export const INFO:DashInfo[] = [
  {
    "sun": {
      "img": "/images/avat_1.png",
      "name": "John Doe"
    },
    "total": {
      "type": "Chip",
      "label": "16.7%",
      "bgColor": "bg-[var(--color-Badge-orange-shade)]",
      "borderColor": "",
      "textColor": "#DC6803",
      "className": ""
    },
    "score": {
      "type": "ScoreOutput",
      "label": "50% (1/2)",
      "progressValue": 50,
      "variant": "secondary",
      "className": "!mt-0"
    },
    "Time": "00:53",
    "analysis": {
      "type": "ProgressBars",
      "level": 100
    },
    "startDate": "20%",
    "generic": {
      "type": "Chip",
      "label": "0% (0/2)",
      "bgColor": "bg-[var(--color-Background-bg-secondary)]",
      "borderColor": "border border-[var(--color-Badge-Pink-border)]",
      "textColor": "#FF75E5",
      "className": ""
    }
  }
]
