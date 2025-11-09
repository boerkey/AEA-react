import React from "react";

import {NavigationContainer} from "@react-navigation/native";
import {createStackNavigator} from "@react-navigation/stack";
import {createDrawerNavigator} from "@react-navigation/drawer";

import {FULL_SW} from "./Helpers";

import {
    Splash,
    LeftDrawer,
    Login,
    Ranks,
    Tutorials2,
    EmeraldShop2,
    GameHistory,
    Events2,
    Test,
    Settings,
    Home2,
    Profile2,
    VillageSettings,
    ClanListDetails,
    Messages,
    Agreements2,
    Arena2,
    ArenaMyHero,
    ArenaBattleDetail,
    EpigraphDetails,
    WarDetails,
    Wars,
    ClanPage2,
} from "./Screens";
import {navigationRef} from "./Helpers/navigator";
import {ProfileModal2} from "./Components";
import ModerationPanel from "./Screens/ModerationPanel";

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// hello ı love you very much <3 your kusum Lera - 03.08.24 18:50

function Root() {
    return (
        <Stack.Navigator initialRouteName={"Splash"} screenOptions={{headerShown: false}}>
            <Stack.Screen name="Splash" component={Splash} />
            <Stack.Screen options={{gestureEnabled: false}} name="Login" component={Login} />
            <Stack.Screen options={{gestureEnabled: false}} name="Home" component={Home2} />
            <Stack.Screen name="Agreements" component={Agreements2} />
            <Stack.Screen name="ClanPage" component={ClanPage2} />
            <Stack.Screen name="Profile" component={Profile2} />
            <Stack.Screen name="Ranks" component={Ranks} />
            <Stack.Screen name="Tutorials" component={Tutorials2} />
            <Stack.Screen name="EmeraldShop" component={EmeraldShop2} />
            <Stack.Screen name="GameHistory" component={GameHistory} />
            <Stack.Screen name="Events" component={Events2} />
            <Stack.Screen name="ModerationPanel" component={ModerationPanel} />
            <Stack.Screen name="Test" component={Test} />
            <Stack.Screen name="Settings" component={Settings} />
            <Stack.Screen name="VillageSettings" component={VillageSettings} />
            <Stack.Screen name="ProfileModal" component={ProfileModal2} />
            <Stack.Screen name="ClanPage2" component={ClanPage2} />
            <Stack.Screen name="ClanListDetails" component={ClanListDetails} />
            <Stack.Screen name="Messages" component={Messages} />
            <Stack.Screen name="Arena" component={Arena2} />
            <Stack.Screen name="ArenaMyHero" component={ArenaMyHero} />
            <Stack.Screen name="ArenaBattleDetail" component={ArenaBattleDetail} />
            <Stack.Screen name="EpigraphDetails" component={EpigraphDetails} />
            <Stack.Screen name="WarDetails" component={WarDetails} />
            <Stack.Screen name="Wars" component={Wars} />
        </Stack.Navigator>
    );
}

function DrawerNavigation() {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerStyle: {width: FULL_SW * 0.5},
            }}
            drawerContent={props => <LeftDrawer {...props} />}>
            <Drawer.Screen name="Root" component={Root} />
        </Drawer.Navigator>
    );
}

export default function Router() {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator>
                <Stack.Screen
                    name="Main"
                    component={DrawerNavigation}
                    options={{headerShown: false}}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
