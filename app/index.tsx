import React from "react";
import { StatusBar } from "react-native";
import LandingPage from "../src/components/LandingPage";

export default function Index() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <LandingPage />
    </>
  );
}
