import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

type ButtonProps = TouchableOpacityProps & {
    label: string
}

export function Button({ label, ...rest }: ButtonProps) {
    return (
        <TouchableOpacity style={styles.button} activeOpacity={0.7} {...rest}>
            <Text style={styles.text}>{label}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        width: "80%",
        height: 42,
        backgroundColor: "#EE1C25",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 24,
    },
    text: {
        fontSize: 16,
        fontFamily: "Montserrat_700Bold",
        color: "#fff",
    }
})

