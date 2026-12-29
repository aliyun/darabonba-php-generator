<?php

// This file is auto-generated, don't edit it. Thanks.
 
namespace Dara\PHP\Tests;
use Darabonba\OpenApi\OpenApiClient;
class Client extends OpenApiClient {
  /**
   * @var string
   */
  protected $_endpoint;

  /**
   * @var string
   */
  protected $_regionId;

  /**
   * @var string
   */
  protected $_endpointRule;

  /**
   * @var string
   */
  protected $_network;

  /**
   * @var string
   */
  protected $_suffix;

  /**
   * @var string[]
   */
  protected $_endpointMap;


  public function __construct($config)
  {
    parent::__construct($config);
    $_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;
    $this->_endpoint = $this->getEndpoint('ecs', $this->_regionId, $this->_endpointRule, $this->_network, $this->_suffix, $this->_endpointMap, $this->_endpoint);
    if (isset($this->_attributeMap)) {
      if (is_null($this->_attributeMap->key)) {
        $this->_attributeMap->key = [];
      }
      $this->_attributeMap->key['productVersion'] = "u";
      if (class_exists('\\Composer\\InstalledVersions')) {
        try {
          if (\Composer\InstalledVersions::isInstalled("alibabacloud/example")) {
            $this->_attributeMap->key['productVersion'] = \Composer\InstalledVersions::getPrettyVersion("alibabacloud/example") ?: 'u';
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
    return $endpoint;
  }

}
