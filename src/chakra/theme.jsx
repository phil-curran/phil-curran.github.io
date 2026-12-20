import { extendTheme } from "@chakra-ui/react";

export default extendTheme({
  config: { initialColorMode: "dark", useSystemColorMode: false },
  components: { Modal: { baseStyle: { dialog: { bg: "#252b2e", color: "#eef3f3" } } } },
  fonts: { body: "'Inter Variable', Arial, sans-serif", heading: "'Inter Variable', Arial, sans-serif" },
  styles: { global: { body: { background: "#0e0e11", color: "#eef3f3" } } },
});
