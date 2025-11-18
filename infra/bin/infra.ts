#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { FarmersMarketStack } from "../lib/infra-stack";

const app = new cdk.App();
new FarmersMarketStack(app, "FarmersMarketStack", {});

