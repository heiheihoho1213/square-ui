# ManagerUi

## 开发

> yarn + node 12

### 开发组件

```
npm run start
```

### 测试

```
npm run test
```

### 构建ui库

```shell
npm run build:lib
# 必须在build:lib后执行，会读取publish目录为ui库地址进行app构建
npm run build:app
```

## 发布新版本

在master分支上，当当前版本所有的特性和已知bug都已修复，运行
```shell
git fetch --tags
# 选择发布版本的粒度，参见semver语义化版本规则
npm version major|minor|patch
git push --follow-tags origin master
```
publish到私有registry工作已有ci完成

## 制作CI image

参照 ci/Dockerfile制作precommit image。该image包含当前项目所有node依赖，如果项目依赖更改，则需要重新制作并推到`172.16.1.99`私有仓库上。

```
docker build . -f ci/Dockerfile -t tdh/manager-ui-ci-8
docker tag tdh/manager-ui-ci-8 172.16.1.99/frontend/manager-ui/build/manager-ui-ci-8
docker push 172.16.1.99/frontend/manager-ui/build/manager-ui-ci-8
```

产品效果图：

![image](./images/button.png)
![image](./images/form.png)
![image](./images/message.png)
![image](./images/modal.png)
![image](./images/progress.png)
