import { PrintFile, PrintShop } from './types';

export const RECENT_FILES: PrintFile[] = [
  {
    id: 'thesis',
    name: 'Final_Thesis.pdf',
    size: '2.4 MB',
    pages: 12,
    previewUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEj4FjYzdnINdiLosdXOUXwq9BcAYrDaQm51Qh_ZUxcnx9YIPGsst3HHbx8Aw8Ig8b90wMbJcSq3xMUNkSj58iAAQTkXz9DS3ZkLrc1PHHU7u-vSqb4qB7Ol7gUwH7QC6Qol0a1LRMI6PZ_3gGobW6n66GFBwvzebvfiaJ9Sv1CQoc6G9-Chzz_0r1SSq_e76ZgAsZPXSO81l57i4hqEk2aFuR9Ze9K65y0akVh9cBNEABZiTEzxdU6beGF_BE5awwGX-LnqY_ryo',
    timeText: '2h ago'
  },
  {
    id: 'floorplan',
    name: 'Floor_Plan.pdf',
    size: '5.1 MB',
    pages: 8,
    previewUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjqaSwyOPw9EU0NQRv35_wZ_274k6XsgvW-xKb7_y-a5LHJLRIs6fCV6_zglKCtYTUL7x7QhPUlSNFXrs41qVgf8p2-kOOylSJmm2A9BlXPXM2PAmi1pSwWRFp3JFO_YpAIvl2nB9y2H5xQlTbqxvyKaXfNvzPMfbHwvJg20CEu_BLbVnwDYz3JBrdOnuxbTziUcFKjwTHM-J3v3ZlKdBeBHY6E3N_Dn3xOYFbYepztaceWRVVevophHu9iIPSmFIpfD6jsULhKhA',
    timeText: '5h ago'
  },
  {
    id: 'resume',
    name: 'Resume_V2.pdf',
    size: '1.2 MB',
    pages: 2,
    previewUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGbiw_aam6dY8kG_LeI_ooIdBnETXihg5uwOs7X1Jnbf7Gz3FMMutMiSzJnI97VIfovob5x9vAEy3Ljm7gAWwLhphfmxEDy49gORT-5hCkmwFhXJaz0L4xfASijYoy5v6jDV15Tx16-qbqAaX5NAX9X2Duj1Rkqvmt8hfhxl-lwqhMX46Y_sVsTpFJHN1eh7Mjq72EqGOaCdd-0YwoqbInetRpf0E9_0CNRO4QqYHlRD97HRU_twsDpp1dq9378reXx6vpJsJNY60',
    timeText: 'Yesterday'
  }
];

export const NEARBY_SHOPS: PrintShop[] = [
  {
    id: 'copycloud',
    name: 'CopyCloud Express',
    distance: '0.4 km',
    openText: 'Open until 10 PM',
    rating: '4.9',
    reviews: '120+',
    timeWalk: '8 MINS',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWS2a2g0Iq9CtNMlkLtqySFbZtWzGtA0lVNCfaqDi2KHwPMzWaa7F_giDQwHpYIM8Pbh2WwOvh019HL5dlMomibNUhxdPHm2Q27ZV6WBHkzC1sH2_tt4-QXpQiNTjkZ_0OBz2Eq2Ev7majJ_4KTmfPmmRk_zEj2hwuywwoXXPQjwA05YPo2zeZO6zSPFudMn8iJLefloIx5aYJABxqTKInbshgXuklvDCIUFnCeGMC2xdade56P4DlYdlHy9da2VmMbaq3EadHRR8'
  },
  {
    id: 'printpal',
    name: 'PrintPal Studio',
    distance: '1.2 km',
    openText: 'Open 24/7',
    rating: '4.7',
    reviews: '80+',
    timeWalk: '12 MINS',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCA3tvMVjVAT91pVzF_07p0Xwq2_MnpLoVa0FUg1HhERGFq2g-Am3rP158z3E0ADap9NtcZG0TPHwF684JPWtfIPMfDyMqrYmgZvwcZxtavsvfy6HUEgrw9tAWwuqdw9lRxy5uJ0_Ze6Mhjm6N3G6Xl1LPJZzajdwNE5XnD2z_oUSuwO2z2tVcMR9YRH96mKZ5DnRex12SmO0qlWp0U4VknVWCwmaphHgTQAczKtBZnzvjm54K-3TpeoPHN6uSb4-HW_jm6YHpt8t4'
  }
];

export const QUICK_PRINT_OPTIONS = [
  { id: 'resume_print', label: 'Resume Printing', iconName: 'contact_page' },
  { id: 'microproject', label: 'Microproject Reports', iconName: 'article' },
  { id: 'lab_records', label: 'Lab Records', iconName: 'science' },
  { id: 'certificates', label: 'Certificates', iconName: 'workspace_premium' },
  { id: 'posters', label: 'Posters', iconName: 'gallery_thumbnail' },
  { id: 'more', label: 'More', iconName: 'more_horiz' }
];
