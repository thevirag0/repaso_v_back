import { UserController } from "./controller/UserController";

const API = '/api/facturator/v1';
export const Routes = [
    {
        method: "get",
        route: API + "/users",
        controller: UserController,
        action: "all"
    },
    {
        method: "get",
        route: API + "/user/:email/:passwd",
        controller: UserController,
        action: "validate"
    },
    {
        method: "get",
        route: API + "/orders",
        controller: UserController,
        action: "all"
    }, {
        method: "get",
        route: API + "/orders/:id",
        controller: UserController,
        action: "one"
    }, {
        method: "post",
        route: API + "/order",
        controller: UserController,
        action: "save"
    }, {
        method: "delete",
        route: API + "/orders/:id",
        controller: UserController,
        action: "remove"
    }
]