<?php

use AlibabaCloud\SDK\Ecs\V20140526\Ecs;
use AlibabaCloud\SDK\Ecs\V20140526\Models\DescribeRegionsRequest;
use Darabonba\OpenApi\Models\Config;

require $argv[1];
if (!getenv('ECS_TEST_ENDPOINT')) {
    throw new RuntimeException('run via header.js');
}
$client = new Ecs(new Config([
    'endpoint' => getenv('ECS_TEST_ENDPOINT'),
    'protocol' => 'HTTP',
    'regionId' => 'cn-hangzhou',
    'accessKeyId' => 'example',
    'accessKeySecret' => 'example-secret',
]));
$response = $client->describeRegions(new DescribeRegionsRequest([]));
if ($response->body->requestId !== 'local-ecs-test') {
    throw new RuntimeException('unexpected response');
}
