export interface Service {
  id: string
  name: string
  pricePerHour: number
  duration: string
  description: string
  image: string
}

export const services: Service[] = [
  {
    id: "hot-stone",
    name: "Hot Stone Massage",
    pricePerHour: 180,
    duration: "60 minutes",
    description: "Warm stones are placed on the body to deeply relax muscles and relieve tension.",
    image: "/images/hot-stone.jpg",
  },
  {
    id: "swedish",
    name: "Swedish Massage",
    pricePerHour: 120,
    duration: "60 minutes",
    description: "Gentle, relaxing massage to ease tension and improve circulation.",
    image: "/images/swedish.jpg",
  },
  {
    id: "sports",
    name: "Sports Massage",
    pricePerHour: 150,
    duration: "60 minutes",
    description: "Designed for athletes, this massage helps prevent injuries and improve performance.",
    image: "/images/sports.jpg",
  },
  {
    id: "deep-tissue",
    name: "Deep Tissue Massage",
    pricePerHour: 210,
    duration: "60 minutes",
    description: "Targets deeper muscle layers to relieve chronic pain and stiffness.",
    image: "/images/deep-tissue.jpg",
  },
  {
    id: "aromatherapy",
    name: "Aromatherapy Massage",
    pricePerHour: 132,
    duration: "60 minutes",
    description: "Massage with essential oils for relaxation and mood enhancement.",
    image: "/images/aromatherapy.jpg",
  },
  {
    id: "prenatal",
    name: "Prenatal Massage",
    pricePerHour: 168,
    duration: "60 minutes",
    description: "Specially designed for expectant mothers to relieve pregnancy discomfort and promote relaxation.",
    image: "/images/prenatal.jpg",
  },
]
