import { Request, Response } from 'express';
import * as PlayerService from '../services/players-service';

export const getPlayers = async (req: Request, res: Response) => {
    const data = await PlayerService.getPlayersService();
    res.status(data.statusCode).json(data.body);
}

export const postPlayer = async (req: Request, res: Response) => {
    const request = req.body;
    const data = await PlayerService.postPlayerService(request);
    res.status(data.statusCode).json(data.body);
}

export const updatePlayer = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const request = req.body;
    const data = await PlayerService.updatePlayerByIdService(id, request);
    res.status(data.statusCode).json(data.body);
}


export const deletePlayer = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const data = await PlayerService.deletePlayerService(id);
    res.status(data.statusCode).json(data.body);
}

export const getPlayerById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const data = await PlayerService.getPlayerByIdService(id);
    res.status(data.statusCode).json(data.body);
}
