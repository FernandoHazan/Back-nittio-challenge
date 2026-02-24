import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";

import Event from "./models/Event.js";
import User from "./models/User.js";
import Interaction from "./models/Interaction.js";

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    console.log("Limpando banco...");
    await Interaction.deleteMany();
    await User.deleteMany();
    await Event.deleteMany();

    console.log("Criando evento...");

    const event = await Event.create({
      name: "Festa de Verão",
      description: "Uma festa animada para curtir o verão com amigos e boa música.",
    });
    const event1 = await Event.create({
      name: "Workshop de Programação",
      description: "Aprenda novas tecnologias e conecte-se com outros desenvolvedores.",
    });
    const event2 = await Event.create({
      name: "Encontro de Startups",
      description: "Networking com empreendedores e oportunidades de negócios.",
    });
    

    console.log("Criando usuários...");

    const users = await User.insertMany([
    {
        name: "Jonnão",
        description: "Gosto de café e viagens.",
        age: 28,
        photo: "https://randomuser.me/api/portraits/men/1.jpg",
        event: [event._id, event1._id, event2._id],
      },
      {
        name: "Maria",
        description: "Apaixonada por música.",
        age: 25,
        photo: "https://randomuser.me/api/portraits/women/2.jpg",
        event: [event._id, event2._id],
      },
      {
        name: "Pedro",
        description: "Programador e gamer.",
        age: 30,
        photo: "https://randomuser.me/api/portraits/men/3.jpg",
        event: event._id,
      },
      {
        name: "Ana",
        description: "Adoro esportes e natureza.",
        age: 27,
        photo: "https://randomuser.me/api/portraits/women/4.jpg",
        event: event._id,
      },
      {
        name: "Lucas",
        description: "Fã de tecnologia e startups.",
        age: 22,
        photo: "https://randomuser.me/api/portraits/men/5.jpg",
        event: event._id,
      },
]);

const users1 = await User.insertMany([
      {
        name: "Carla",
        description: "Amo fotografia e cinema.",
        age: 29,
        photo: "https://randomuser.me/api/portraits/women/6.jpg",
        event: [event1._id, event._id],
      },
      {
        name: "Rafael",
        description: "Pratico corrida e trilhas.",
        age: 31,
        photo: "https://randomuser.me/api/portraits/men/7.jpg",
        event: event1._id,
      },
      {
        name: "Juliana",
        description: "Leitora ávida e escritora.",
        age: 26,
        photo: "https://randomuser.me/api/portraits/women/8.jpg",
        event: event1._id,
      },
      {
        name: "Bruno",
        description: "Curto jogos de tabuleiro.",
        age: 24,
        photo: "https://randomuser.me/api/portraits/men/9.jpg",
        event: event1._id,
      },
]);

const users2 = await User.insertMany([
      {
        name: "Fernanda",
        description: "Yoga e meditação diariamente.",
        age: 32,
        photo: "https://randomuser.me/api/portraits/women/10.jpg",
        event: [event2._id, event1._id],
      },
      {
        name: "Gustavo",
        description: "Entusiasta de carros.",
        age: 27,
        photo: "https://randomuser.me/api/portraits/men/11.jpg",
        event: event2._id,
      },
      {
        name: "Patrícia",
        description: "Cozinheira nas horas vagas.",
        age: 33,
        photo: "https://randomuser.me/api/portraits/women/12.jpg",
        event: event2._id,
      },
      {
        name: "Diego",
        description: "Surfista de fim de semana.",
        age: 23,
        photo: "https://randomuser.me/api/portraits/men/13.jpg",
        event: event2._id,
      },
      ]);


    console.log("Criando interações iniciais...");

    await Interaction.create({
      event: event._id,
      fromUser: users[0]._id,
      toUser: users[1]._id,
    });

    console.log("Seed executada com sucesso 🌱🔥");
    process.exit();
  } catch (error) {
    console.error("Erro na seed:", error);
    process.exit(1);
  }
};

seed();