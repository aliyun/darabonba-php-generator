<?php

// This file is auto-generated, don't edit it. Thanks.
 
namespace Dara\PHP\Tests;
use Darabonba\OpenApi\OpenApiClient;
class Client extends OpenApiClient {

  public function __construct($config)
  {
    parent::__construct($config);
    $_endpointSource = isset($this->_endpoint) ? $this->_endpoint : null;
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



}
