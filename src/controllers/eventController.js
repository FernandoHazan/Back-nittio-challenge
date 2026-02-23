import User from "../models/User.js";
import Event from "../models/Event.js";
import Interaction from "../models/Interaction.js";
import mongoose from "mongoose";

export const getUsersByEvent = async (req, res) => {
    try {
        const { eventId } = req.params;

        // Verifica se evento existe
        const eventExists = await Event.findById(eventId);
        if (!eventExists) {
            return res.status(404).json({ message: "Evento não encontrado" });
        }

        const users = await User.find({ event: eventId })
            .populate("event");

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar usuários do evento" });
    }
};

export const getAllEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ createdAt: -1 });

        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar eventos" });
    }
};

export const getUsersForEventWithArrowStatus = async (req, res) => {
    try {
        const { eventId, userId } = req.params;

        // Validar ObjectId
        if (!mongoose.Types.ObjectId.isValid(eventId) ||
            !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: "ID inválido" });
        }

        // Buscar usuários do evento (exceto ele mesmo)
        const users = await User.find({
            event: eventId,
            _id: { $ne: userId }
        });

        // Buscar interações já feitas por esse usuário
        const interactions = await Interaction.find({
            event: eventId,
            fromUser: userId
        });

        // Criar array com IDs já flechados
        const arrowedUserIds = interactions.map(i => i.toUser.toString());

        // Montar resposta com flag
        const formattedUsers = users.map(user => ({
            _id: user._id,
            name: user.name,
            description: user.description,
            age: user.age,
            photo: user.photo,
            alreadyArrowed: arrowedUserIds.includes(user._id.toString())
        }));

        res.json(formattedUsers);

    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar usuários do evento" });
    }
};
