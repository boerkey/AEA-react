import * as $ from "../Actions/actionTypes";

const initialState = {
    v2: 1,
    v22: 1,
    combatgoal: 0,
    cor_x: "",
    cor_y: "",
    cor_z: "",
    combatLoading: false,

    popAmount: 0,
    transferPopulations: {worker: 0, cow: 0, horse: 0},
    transferPopulationsAmount: 0,
    spyAmount: 0,
    prophetAmount: 0,
    caravanAmount: 0,
    caravanCarryType: 0,
    caravanCarryAmount: 0,
};

const warSceneReducer = (state = initialState, action) => {
    switch (action.type) {
        case "SET_V2":
            return {...state, v2: action.payload};

        case "SET_V22":
            return {...state, v22: action.payload};

        case "SET_VIEW_2_VALUES":
            return {
                ...state,
                v2: action.v2,
                v22: action.v22,
                combatgoal: action.combatgoal,
                cor_x: action.cor_x,
                cor_y: action.cor_y,
                cor_z: action.cor_z,
            };

        case "SET_COMBAT_GOAL":
            return {...state, combatgoal: action.payload};

        case "SET_COR_X":
            return {...state, cor_x: action.payload};

        case "SET_COR_Y":
            return {...state, cor_y: action.payload};

        case "SET_COR_Z":
            return {...state, cor_z: action.payload};

        case "SET_COMBAT_LOADING":
            return {...state, combatLoading: action.payload};

        case "REFRESH":
            return {...state, combatLoading: false};

        case $.SET_COMBAT_UNITS_AND_POPULATIONS: {
            return {
                ...state,
                ...action.payload,
            };
        }

        default:
            return state;
    }
};

export default warSceneReducer;
