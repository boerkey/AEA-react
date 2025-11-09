import {combineReducers} from 'redux';

import warSceneReducer from './warSceneReducer';
import authReducer from './authReducer';
import epigraphSceneReducer from './epigraphSceneReducer';
import notificationReducer from './notificationReducer';
import commonReducer from './commonReducer';
import uiReducer from './uiReducer';

export default combineReducers({
    warSceneReducer,
    epigraphSceneReducer,
    authReducer,
    notificationReducer,
    commonReducer,
    uiReducer,
});
