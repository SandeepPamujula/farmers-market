import {
  Stack,
  StackProps,
  Duration,
  aws_s3 as s3,
  aws_s3_deployment as s3deploy,
  aws_cloudfront as cloudfront,
  aws_cloudfront_origins as origins,
  aws_lambda as lambda,
  CfnOutput,
} from "aws-cdk-lib";
import { Construct } from "constructs";
import * as path from "path";

export class FarmersMarketStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    // Get the project root (one level up from infra directory)
    const projectRoot = path.resolve(__dirname, "../..");

    // S3 bucket for static assets
    const staticBucket = new s3.Bucket(this, "StaticBucket", {
      publicReadAccess: false,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
    });

    // Deploy static assets to S3
    new s3deploy.BucketDeployment(this, "StaticDeployment", {
      destinationBucket: staticBucket,
      sources: [
        s3deploy.Source.asset(path.join(projectRoot, ".open-next/assets")),
      ],
    });

    // Lambda function for SSR and API routes (OpenNext uses server-function)
    const serverFn = new lambda.Function(this, "ServerFn", {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: "index.handler",
      code: lambda.Code.fromAsset(
        path.join(projectRoot, ".open-next/server-function")
      ),
      memorySize: 1024,
      timeout: Duration.seconds(30),
      environment: {
        NODE_ENV: "production",
      },
    });

    // Create Function URL for the server function
    const functionUrl = serverFn.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE,
      cors: {
        allowedOrigins: ["*"],
        allowedMethods: [lambda.HttpMethod.ALL],
        allowedHeaders: ["*"],
      },
    });

    // CloudFront distribution
    const distribution = new cloudfront.Distribution(this, "Distribution", {
      defaultBehavior: {
        origin: new origins.FunctionUrlOrigin(functionUrl),
        viewerProtocolPolicy:
          cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        allowedMethods: cloudfront.AllowedMethods.ALLOW_ALL,
        cachePolicy: cloudfront.CachePolicy.CACHING_DISABLED,
      },
      additionalBehaviors: {
        "_next/static/*": {
          origin: new origins.S3Origin(staticBucket),
          viewerProtocolPolicy:
            cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
        },
        "static/*": {
          origin: new origins.S3Origin(staticBucket),
          viewerProtocolPolicy:
            cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
        },
      },
    });

    // Output the CloudFront distribution URL
    new CfnOutput(this, "DistributionUrl", {
      value: `https://${distribution.distributionDomainName}`,
      description: "CloudFront Distribution URL",
    });

    new CfnOutput(this, "FunctionUrl", {
      value: functionUrl.url,
      description: "Lambda Function URL",
    });
  }
}

