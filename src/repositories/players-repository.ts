import { PlayerModel } from "../models/player-model";
import * as readPlayersFomJson from "../utils/readPlayersFomJson";

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return readPlayersFomJson.readDatabase();
};

export const insertPlayer = async (player: PlayerModel) => {
    const database = await readPlayersFomJson.readDatabase();
    database.push(player);
    await readPlayersFomJson.writeDatabase(database);
    return player;
}

export const updatePlayer = async (id: number, player: PlayerModel) => {
    const database = await readPlayersFomJson.readDatabase();

    const index = database.findIndex(player => player.id === id);

    if (index !== -1) {
        database[index] = { ...database[index], ...player };
        await readPlayersFomJson.writeDatabase(database);
        return database[index];
    }

    return undefined;
}

export const deletePlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    const database = await readPlayersFomJson.readDatabase();

    const index = database.findIndex(player => player.id === id);

    if (index !== -1) {
        const [deleted] = database.splice(index, 1);
        await readPlayersFomJson.writeDatabase(database);
        return deleted;
    }

    return undefined;
}

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    const database = await readPlayersFomJson.readDatabase();
    return database.find(player => player.id === id)
}
