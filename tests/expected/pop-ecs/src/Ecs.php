<?php

// This file is auto-generated, don't edit it. Thanks.

namespace AlibabaCloud\SDK\Ecs\V20140526;
use Darabonba\OpenApi\OpenApiClient;
use Darabonba\GatewayPop\Client;
use Darabonba\OpenApi\Utils;
use AlibabaCloud\SDK\Ecs\V20140526\Models\DescribeRegionsRequest;
use AlibabaCloud\Dara\Models\RuntimeOptions;
use AlibabaCloud\SDK\Ecs\V20140526\Models\DescribeRegionsResponse;
use Darabonba\OpenApi\Models\OpenApiRequest;
use Darabonba\OpenApi\Models\Params;
/**
 */
class Ecs extends OpenApiClient {

  public function __construct($config)
  {
    parent::__construct($config);
    $_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;
    $this->_productId = 'Ecs';
    $gatewayClient = new Client();
    $this->_spi = $gatewayClient;
    $this->_endpointRule = 'regional';
    $this->_endpointMap = [
      'cn-hangzhou' => 'ecs-cn-hangzhou.aliyuncs.com',
    ];
    $this->checkConfig($config);
    $this->_endpoint = $this->getEndpoint('ecs', $this->_regionId, $this->_endpointRule, $this->_network, $this->_suffix, $this->_endpointMap, $this->_endpoint);
    if (isset($this->_attributeMap)) {
      if (is_null($this->_attributeMap->key)) {
        $this->_attributeMap->key = [];
      }
      $this->_attributeMap->key['productVersion'] = "u";
      if (class_exists('\\Composer\\InstalledVersions')) {
        try {
          if (\Composer\InstalledVersions::isInstalled("alibabacloud/ecs-20140526")) {
            $this->_attributeMap->key['productVersion'] = \Composer\InstalledVersions::getPrettyVersion("alibabacloud/ecs-20140526") ?: 'u';
          }
        } catch (\Exception $e) {
        }
      }
      if (!isset($this->_endpoint) || !$this->_endpoint) {
        $this->_attributeMap->key['endpointSource'] = 'u';
      } elseif ($this->_endpoint !== $_endpointSource) {
        $this->_attributeMap->key['endpointSource'] = 'l';
      } else {
        $this->_attributeMap->key['endpointSource'] = 'p';
      }
    }
  }


  /**
   * @param string $productId
   * @param string $regionId
   * @param string $endpointRule
   * @param string $network
   * @param string $suffix
   * @param string[] $endpointMap
   * @param string $endpoint
   * @return string
   */
  public function getEndpoint($productId, $regionId, $endpointRule, $network, $suffix, $endpointMap, $endpoint)
  {
    if (!is_null($endpoint)) {
      return $endpoint;
    }

    if (!is_null($endpointMap) && !is_null(@$endpointMap[$regionId])) {
      return @$endpointMap[$regionId];
    }

    return Utils::getEndpointRules($productId, $regionId, $endpointRule, $network, $suffix);
  }

  /**
   * Queries a list of regions based on parameters such as billing method and resource type.
   *
   * @param request - DescribeRegionsRequest
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DescribeRegionsResponse
   * @param DescribeRegionsRequest $request
   * @param RuntimeOptions $runtime
   * @return DescribeRegionsResponse
   */
  public function describeRegionsWithOptions($request, $runtime)
  {
    $request->validate();
    $query = [ ];
    if (!is_null($request->acceptLanguage)) {
      @$query['AcceptLanguage'] = $request->acceptLanguage;
    }

    if (!is_null($request->instanceChargeType)) {
      @$query['InstanceChargeType'] = $request->instanceChargeType;
    }

    if (!is_null($request->ownerAccount)) {
      @$query['OwnerAccount'] = $request->ownerAccount;
    }

    if (!is_null($request->ownerId)) {
      @$query['OwnerId'] = $request->ownerId;
    }

    if (!is_null($request->resourceOwnerAccount)) {
      @$query['ResourceOwnerAccount'] = $request->resourceOwnerAccount;
    }

    if (!is_null($request->resourceOwnerId)) {
      @$query['ResourceOwnerId'] = $request->resourceOwnerId;
    }

    if (!is_null($request->resourceType)) {
      @$query['ResourceType'] = $request->resourceType;
    }

    $req = new OpenApiRequest([
      'query' => Utils::query($query),
    ]);
    $params = new Params([
      'action' => 'DescribeRegions',
      'version' => '2014-05-26',
      'protocol' => 'HTTPS',
      'pathname' => '/',
      'method' => 'POST',
      'authType' => 'AK',
      'style' => 'RPC',
      'reqBodyType' => 'formData',
      'bodyType' => 'json',
    ]);
    return DescribeRegionsResponse::fromMap($this->callApi($params, $req, $runtime));
  }

  /**
   * Queries a list of regions based on parameters such as billing method and resource type.
   *
   * @param request - DescribeRegionsRequest
   * @returns DescribeRegionsResponse
   * @param DescribeRegionsRequest $request
   * @return DescribeRegionsResponse
   */
  public function describeRegions($request)
  {
    $runtime = new RuntimeOptions([ ]);
    return $this->describeRegionsWithOptions($request, $runtime);
  }

}
