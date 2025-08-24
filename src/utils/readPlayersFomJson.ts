import { promises as fs } from 'fs';
import { PlayerModel } from '../models/player-model';

const filePath = 'src/data/players.json';

export const readDatabase = async (): Promise<PlayerModel[]> => {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
};

export const writeDatabase = async (data: PlayerModel[]): Promise<void> => {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
};
