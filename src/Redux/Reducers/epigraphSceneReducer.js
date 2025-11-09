const initialState = {
    epigraphs: [],
    epigraphsLoading: true,
    title: '',
    text: '',
};

const epigraphSceneReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SET_EPIGRAPHS':
            return {...state, epigraphs: action.payload};

        case 'SET_TITLE':
            return {...state, title: action.payload};

        case 'SET_TEXT':
            return {...state, text: action.payload};

        default:
            return state;
    }
};

export default epigraphSceneReducer;
