import { PlayerModel } from "../models/player-model";
import * as PlayerRepository from "../repositories/players-repository"
import * as HttpResponse from "../utils/http-helper";

export const getPlayersService = async () => {
    const data = await PlayerRepository.findAllPlayers();
    let response = null;

    if (data) {
        response = await HttpResponse.OK(data);
    } else {
        response = await HttpResponse.NO_CONTENT()
    }

    return response;
}

export const postPlayerService = async (player: PlayerModel) => {
    let response = null;

    if (Object.keys(player).length > 0) {
        const data = await PlayerRepository.insertPlayer(player);
        response = await HttpResponse.CREATED(data);
    } else {
        response = HttpResponse.BAD_REQUEST();
    }

    return response;
}

export const updatePlayerByIdService = async (id: number, player: PlayerModel) => {
    const data = await PlayerRepository.updatePlayer(id, player);
    let response = null;

    if (data) {
        response = await HttpResponse.OK(data);
    } else {
        response = await HttpResponse.NO_CONTENT();
    }

    return response;
}

export const deletePlayerService = async (id: number) => {
    const data = await PlayerRepository.deletePlayerById(id);
    let response = null;

    if (data) {
        response = await HttpResponse.OK(data);
    } else {
        response = await HttpResponse.NO_CONTENT()
    }

    return response;
}

export const getPlayerByIdService = async (id: number) => {
    const data = await PlayerRepository.findPlayerById(id);
    let response = null;

    if (data) {
        response = await HttpResponse.OK(data);
    } else {
        response = await HttpResponse.NO_CONTENT()
    }

    return response;
}
