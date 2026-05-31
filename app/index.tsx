import { useState } from "react";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  View,
} from "react-native";

const deviceHeight = Dimensions.get("window").height;
const deviceWidth = Dimensions.get("window").width;

export default function App() {
  const [passwordDefault, setPasswordDefault] = useState(" ");
  const [screen, setScreen] = useState("start");

  return (
    <View style={styles.container}>
      {screen === "start" && (
        <View style={styles.passwordPage}>
          <Text style={styles.paragraph}>Enter Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordBox}
              onChangeText={setPasswordDefault}
              value={passwordDefault}
            />
            <TouchableHighlight
              style={styles.enterButton}
              onPress={() => setScreen("buttersGift")}
            >
              <Text style={styles.enterText}>ENTER</Text>
            </TouchableHighlight>
          </View>
          <Text style={styles.paragraph}>
            Hint: What's your favorite child's first name?
          </Text>
        </View>
      )}

      {screen === "buttersGift" && (
        <View style={styles.gifDisplay}>
          <TouchableHighlight
            style={styles.gifDisplay}
            onPress={() => setScreen("dinoDanceParty")}
          >
            <ImageBackground
              style={styles.gifDisplay}
              source={{
                uri: "https://codehs.com/uploads/9dddff9823ff98b27f811949a8f06837",
              }}
            />
          </TouchableHighlight>
        </View>
      )}

      {screen === "dinoDanceParty" && (
        <ImageBackground
          style={styles.gifDisplay}
          source={{
            uri: "https://codehs.com/uploads/8bd4fb267b737c6cd8637f623de6787b",
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ecf0f1",
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
  },
  passwordPage: {
    height: deviceHeight,
    width: deviceWidth,
    backgroundColor: "#16161d",
    alignItems: "center",
    justifyContent: "center",
  },
  gifDisplay: {
    height: deviceHeight,
    width: deviceWidth,
    alignItems: "center",
    justifyContent: "center",
  },
  passwordContainer: {
    height: deviceHeight / 7,
    width: deviceWidth,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  passwordBox: {
    height: deviceHeight / 8,
    width: deviceWidth / 3,
    borderColor: "white",
    borderWidth: 1,
    margin: 10,
    color: "white",
    fontSize: 15,
    textAlign: "center",
    fontWeight: "bold",
  },
  enterText: {
    color: "#16161d",
    fontSize: 15,
    textAlign: "center",
    fontWeight: "bold",
  },
  enterButton: {
    height: deviceHeight / 9,
    width: deviceWidth / 4,
    backgroundColor: "white",
    textAlign: "center",
    justifyContent: "center",
  },
});
