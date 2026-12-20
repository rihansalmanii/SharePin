import {randomInt} from "node:crypto"
import { Transfer } from "../models/transfer.model.js";
import { exit } from "node:process";

const generateValidPin = async () => {
    let pin = null;

    while(!pin) {
        pin = randomInt(0, 1000000).toString().padStart(6, "0")

        const isExists = await Transfer.findOne({code: pin})
        if(!isExists) {
            break
        } 
    }

    return pin
}

export {generateValidPin}