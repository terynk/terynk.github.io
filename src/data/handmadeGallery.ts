type HandmadePhoto = {
  id: string;
  craft: "Crochet" | "Knitting" | "Origami";
  src: string;
  alt: string;
};

export const handmadePhotos: HandmadePhoto[] = [
  { id: "crochet-1", craft: "Crochet", src: "/Images/Handmade/green-crochet-plush.jpg", alt: "A light green crocheted plush toy resting in a yellow playground handle." },
  { id: "crochet-2", craft: "Crochet", src: "/Images/Handmade/pink-crochet-plush.jpg", alt: "A pink crocheted plush toy nestled between tree branches with autumn leaves behind it." },
];
