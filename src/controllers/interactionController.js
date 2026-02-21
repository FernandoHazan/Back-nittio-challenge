import Interaction from "../models/Interaction.js";
import User from "../models/User.js";
import Event from "../models/Event.js";

export const createInteraction = async (req, res) => {
    try {
        const { eventId } = req.params;
        const { fromUser, toUser } = req.body;

        // 1️⃣ Evento existe?
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: "Evento não encontrado" });
        }

        // 2️⃣ Usuários existem?
        const sender = await User.findById(fromUser);
        const receiver = await User.findById(toUser);

        if (!sender || !receiver) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        // 3️⃣ Não pode flechar a si mesmo
        if (fromUser === toUser) {
            return res.status(400).json({ message: "Você não pode flechar a si mesmo" });
        }

        // 4️⃣ Ambos pertencem ao mesmo evento?
        if (
            sender.event.toString() !== eventId ||
            receiver.event.toString() !== eventId
        ) {
            return res.status(400).json({ message: "Usuários não pertencem a este evento" });
        }

        // 5️⃣ Já existe flechada?
        const alreadyExists = await Interaction.findOne({
            event: eventId,
            fromUser,
            toUser,
        });

        if (alreadyExists) {
            return res.status(400).json({ message: "Você já flechou essa pessoa" });
        }

        // ✅ Criar interação
        const interaction = await Interaction.create({
            event: eventId,
            fromUser,
            toUser,
        });

        res.status(201).json(interaction);

    } catch (error) {
        res.status(500).json({ message: "Erro ao criar flechada" });
    }
};