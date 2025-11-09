import { createStore, applyMiddleware } from "redux";

const createSagaMiddleware = require("redux-saga").default;
import { createLogger } from "redux-logger";

import reducers from "./Reducers";
import rootSaga from "./Sagas";

const sagaMiddleware = createSagaMiddleware();

const logger = createLogger();

const store = createStore(reducers, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(rootSaga);

export default store;
