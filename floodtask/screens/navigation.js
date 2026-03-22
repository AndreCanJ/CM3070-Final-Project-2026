import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './homescreen';
import News from './news';
import Resources from './resources';
import QuizGame from './quizgame';
import Settings from './settings';
import Achievements from './achievements';
import Checklist from './checklist';

const Tab = createBottomTabNavigator();

const DEFAULT_STATE = {
  points: 0,
  badges: [],
  progress: {
    checklistCompleted: false,
    alertsRead: 0,
    quizScore: 0,
    resourcesViewed: false,
  },
};

export default function BottomNavigation() {
  const [appState, setAppState] = useState(DEFAULT_STATE);

  const mergeState = (params = {}) => {
    setAppState((prev) => ({
      points:
        typeof params.points === 'number' ? params.points : prev.points,
      badges: Array.isArray(params.badges) ? params.badges : prev.badges,
      progress: {
        ...prev.progress,
        ...(params.progress || {}),
      },
    }));
  };

  const injectProps = (props, ScreenComponent) => {
    const wrappedNavigation = {
      ...props.navigation,
      navigate: (screenName, params) => {
        if (params) {
          mergeState(params);
        }
        props.navigation.navigate(screenName, params);
      },
    };

    const wrappedRoute = {
      ...props.route,
      params: appState,
    };

    return (
      <ScreenComponent
        {...props}
        navigation={wrappedNavigation}
        route={wrappedRoute}
      />
    );
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let icon = 'ellipse';

          if (route.name === 'Home') icon = 'home';
          if (route.name === 'News') icon = 'newspaper';
          if (route.name === 'Resources') icon = 'book';
          if (route.name === 'Game') icon = 'game-controller';
          if (route.name === 'Settings') icon = 'settings';
          if (route.name === 'Achievements') icon = 'trophy';
          if (route.name === 'Checklist') icon = 'clipboard';

          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home">
        {(props) => injectProps(props, HomeScreen)}
      </Tab.Screen>

      <Tab.Screen name="News">
        {(props) => injectProps(props, News)}
      </Tab.Screen>

      <Tab.Screen name="Resources">
        {(props) => injectProps(props, Resources)}
      </Tab.Screen>

      <Tab.Screen name="Game">
        {(props) => injectProps(props, QuizGame)}
      </Tab.Screen>

      <Tab.Screen name="Checklist">
        {(props) => injectProps(props, Checklist)}
      </Tab.Screen>

      <Tab.Screen name="Achievements">
        {(props) => injectProps(props, Achievements)}
      </Tab.Screen>

      <Tab.Screen name="Settings">
        {(props) => injectProps(props, Settings)}
      </Tab.Screen>
    </Tab.Navigator>
  );
}