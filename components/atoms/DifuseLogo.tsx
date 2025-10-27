import { Colors, FontSizes, FontWeights, Spacing } from "@/styles";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface DifuseLogoProps {
  size?: number;
  showText?: boolean;
}

/**
 * Difuse logo component with hexagonal container and diamond symbol
 * @param size - Size of the logo container (default: 100)
 * @param showText - Whether to show the "DIFUSE" text below (default: true)
 */
export const DifuseLogo: React.FC<DifuseLogoProps> = React.memo(
  ({ size = 100, showText = true }) => {
    const logoStyles = StyleSheet.create({
      container: {
        alignItems: "center",
        justifyContent: "center",
      },
      hexagon: {
        width: size,
        height: size,
        backgroundColor: Colors.navy,
        borderRadius: size * 0.2,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: showText ? Spacing.sm : 0,
      },
      diamond: {
        fontSize: size * 0.4,
        color: Colors.white,
        fontWeight: FontWeights.bold,
        textAlign: "center",
      },
      text: {
        fontSize: FontSizes.button,
        fontWeight: FontWeights.bold,
        color: Colors.navy,
        letterSpacing: 2,
        textAlign: "center",
      },
    });

    return (
      <View style={logoStyles.container}>
        <View style={logoStyles.hexagon}>
          <Text style={logoStyles.diamond}>◆</Text>
        </View>
        {showText && <Text style={logoStyles.text}>DIFUSE</Text>}
      </View>
    );
  }
);

DifuseLogo.displayName = "DifuseLogo";
