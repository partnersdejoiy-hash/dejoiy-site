// Licensed stock from Pexels (pexels.com/license: free for commercial use).
// These pictures illustrate the kind of work we do. They are not DEJOIY staff,
// offices or clients, and captions must never say they are.
const px = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;

export const photos = {
  cx: { src: px(8866740), by: "Yan Krukau", alt: "A support specialist with a headset at her desk" },
  back: { src: px(33175651), by: "Bia Limova", alt: "Hands checking financial documents with a calculator" },
  aidata: { src: px(8837770), by: "Yan Krukau", alt: "A specialist working on a laptop in a bright office" },
  ts: { src: px(11063292), by: "Amar Preciado", alt: "A reviewer working across several screens in a dark room" },
  cm: { src: px(15717262), by: "Bhavishya", alt: "Screens filled with photographs waiting for review" },
  sales: { src: px(8867244), by: "Yan Krukau", alt: "A smiling agent on a call in a bright office" },
  aitrain: { src: px(27427258), by: "Syirwan Ainu", alt: "Code for a data pipeline on a screen" },
  fin: { src: px(6901511), by: "Pranav Choubey", alt: "Indian rupee notes in close-up" },
  retail: { src: px(4440841), by: "Polina Tankilevitch", alt: "Parcels and shopping bags waiting to be opened" },
  finsvc: { src: px(7580860), by: "RDNE Stock project", alt: "A banker on a phone call in a modern office" },
  ins: { src: px(7734569), by: "Mikhail Nilov", alt: "Hands reviewing an insurance policy on a clipboard" },
  tech: { src: px(36706459), by: "Zayed Hossain", alt: "A developer working at two monitors" },
  health: { src: px(6129159), by: "RDNE Stock project", alt: "Nurses and a doctor at a hospital reception desk" },
  travel: { src: px(33917243), by: "Martijn Stoof", alt: "Aircraft at an airport terminal with ground crew" },
  social: { src: px(11901223), by: "dlxmedia.hu", alt: "A hand scrolling a social feed on a phone" },
  gaming: { src: px(9072216), by: "Yan Krukau", alt: "A gaming room lit in neon with rows of PCs" },
  edu: { src: px(30858451), by: "Anil Sharma", alt: "A student on a video call, studying online" },
  delhi: { src: px(28556110), by: "Dev Choubey", alt: "Delhi streets at night, long exposure" },
  meet: { src: px(8190827), by: "Kampus Production", alt: "Colleagues in a meeting around a table" },
  careers: { src: px(8867230), by: "Yan Krukau", alt: "A team lead with a headset and clipboard on the floor" },
  trust: { src: px(8866749), by: "Yan Krukau", alt: "A specialist focused on a call" },
  cases: { src: px(7658369), by: "Pavel Danilyuk", alt: "A support team working on computers and calls" },
  contact: { src: px(7413995), by: "RDNE Stock project", alt: "Two professionals shaking hands" },
  help: { src: px(8204317), by: "Kampus Production", alt: "Two support agents with headsets at work" },
  insights: { src: px(8721803), by: "VARAN NM", alt: "A professional explaining an idea in a discussion" },
};

const vf = (id, file) => `https://videos.pexels.com/video-files/${id}/${id}-${file}.mp4`;
const vp = (id) => `https://images.pexels.com/videos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;

export const videos = {
  floor: {
    by: "Yan Krukau",
    poster: vp(8865881),
    small: vf(8865881, "sd_960_540_25fps"),
    large: vf(8865881, "hd_1280_720_25fps"),
  },
  office: {
    by: "RDNE Stock project",
    poster: vp(7581202),
    small: vf(7581202, "sd_960_540_30fps"),
    large: vf(7581202, "hd_1280_720_30fps"),
  },
};

export const mediaCredits = [
  ...new Set([...Object.values(videos), ...Object.values(photos)].map((m) => m.by)),
];
