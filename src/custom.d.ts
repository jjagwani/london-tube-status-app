// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { PaletteOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    tfl: {
      bakerloo?: string;
      central?: string;
      circle?: string;
      district?: string;
      elizabeth?: string;
      "hammersmith-city"?: string;
      jubilee?: string;
      metropolitan?: string;
      northern?: string;
      piccadilly?: string;
      victoria?: string;
      "waterloo-city"?: string;
      dlr?: string;
      overground?: string;
      default?: string;
      liberty?: string;
      lioness?: string;
      mildmay?: string;
      suffragette?: string;
      weaver?: string;
      windrush?: string;
    };
  }

  interface PaletteOptions {
    tfl?: {
      bakerloo?: string;
      central?: string;
      circle?: string;
      district?: string;
      elizabeth?: string;
      "hammersmith-city"?: string;
      jubilee?: string;
      metropolitan?: string;
      northern?: string;
      piccadilly?: string;
      victoria?: string;
      "waterloo-city"?: string;
      dlr?: string;
      overground?: string;
      default?: string;
      liberty?: string;
      lioness?: string;
      mildmay?: string;
      suffragette?: string;
      weaver?: string;
      windrush?: string;
    };
  }
}

declare module "*.jpg";
declare module "*.jpeg";
declare module "*.png";
declare module "*.svg";
