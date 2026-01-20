declare module "plantuml-encoder" {
  const plantumlEncoder: {
    encode: (input: string) => string;
    decode?: (input: string) => string;
  };

  export default plantumlEncoder;
}
