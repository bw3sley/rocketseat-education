import * as aws from "@pulumi/aws";

const firstBucket = new aws.s3.Bucket("first-rocketseat-upload-widget-bucket", {
    bucket: "first-rocketseat-upload-widget",
    tags: {
        IAC: "true"
    }
});

const secondBucket = new aws.s3.Bucket("second-rocketseat-upload-widget-bucket", {
    bucket: "second-rocketseat-upload-widget",
    tags: {
        IAC: "true"
    }
});

const ecr = new aws.ecr.Repository("rocketseat-upload-widget-ecr", {
    name: "rocketseat-upload-widget",
    imageTagMutability: "IMMUTABLE",
    tags: {
        IAC: "true"
    }
});

export const firstBucketName = firstBucket.id;
export const firstBucketRegion = firstBucket.region;
export const firstBucketArn = firstBucket.arn;

export const secondBucketName = secondBucket.id;
export const secondBucketRegion = secondBucket.region;
export const secondBucketArn = secondBucket.arn;

export const ecrName = ecr.name;
export const ecrArn = ecr.arn;