import { toJSON, toObject } from "./konversi.js"

const user = { nama: "Andi", umur: 20 }

const jsonStr = toJSON(user);
console.log("JSON String:", jsonStr)

const objUser = toObject(jsonStr)
console.log("Object:", objUser)