type HandmadePhoto = {
  id: string;
  craft: "Crochet" | "Knitting" | "Origami";
  src: string | null;
  alt: string;
};

// Replace null with a public image path and update alt when adding each photo.
export const handmadePhotos: HandmadePhoto[] = [
  { id: "crochet-1", craft: "Crochet", src: "/Images/Handmade/green-crochet-plush.jpg", alt: "A light green crocheted plush toy resting in a yellow playground handle." },
  { id: "knitting-1", craft: "Knitting", src: null, alt: "Handmade knitting work." },
  { id: "origami-1", craft: "Origami", src: null, alt: "Hand-folded origami work." },
  { id: "crochet-2", craft: "Crochet", src: "/Images/Handmade/pink-crochet-plush.jpg", alt: "A pink crocheted plush toy nestled between tree branches with autumn leaves behind it." },
  { id: "knitting-2", craft: "Knitting", src: null, alt: "Handmade knitting work." },
  { id: "origami-2", craft: "Origami", src: null, alt: "Hand-folded origami work." },
];
