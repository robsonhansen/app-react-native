import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
    return (
        <ScrollView contentContainerStyle={styles.containerMain}>
            <View style={styles.container}>
                <Image source={require("@/assets/logo.png")} style={styles.logo} />
                <View style={styles.content}>
                    <Text style={styles.title}>Entrar</Text>
                    <Text style={styles.subTitle}>Acesse sua conta com e-mail e senha</Text>
                </View>
                <View style={styles.form}>
                    <Input placeholder="E-mail" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
                    <Input placeholder="Senha" secureTextEntry autoCapitalize="none" autoCorrect={false} />
                    <Text style={styles.text}>Esqueci minha senha</Text>
                    <Button label="Entrar" />
                </View>


            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    containerMain: {
        flex: 1,
        backgroundColor: "#fff",
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    logo: {
        width: "70%",
        height: 150,
        resizeMode: "contain",
        marginTop: 10,
    },
    content: {
        width: "80%",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: 4,
    },
    title: {
        fontSize: 24,
        fontFamily: "Montserrat_700Bold",
        color: "#282828",
    },
    subTitle: {
        fontSize: 16,
        fontFamily: "Montserrat_400Regular",
        color: "#282828",
    },
    form: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 4,
    },
    text: {
        fontSize: 14,
        fontFamily: "Montserrat_400Regular",
        color: "#282828",
        marginTop: 16,
        textDecorationLine: "underline",
        textAlign: "left",
        width: "80%",
    },
});