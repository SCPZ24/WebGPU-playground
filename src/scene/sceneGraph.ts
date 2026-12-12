import { mat4, type Mat4 } from 'wgpu-matrix';

/**
 * 场景图节点（对应 glTF 2.0 中的 Node）
 * 每个节点维护自身相对于父节点的局部变换矩阵 localMatrix，
 * 以及经由场景图层级级联乘法求得的世界变换矩阵 worldMatrix。
 */
export interface SceneNode {
  /** 节点名称（便于调试与在动画中按名称查找节点） */
  name: string;
  /** 子节点在 nodes 数组中的索引列表 */
  children: number[];
  /** 局部变换矩阵（T * R * S），相对于父节点坐标系 */
  localMatrix: Float32Array<ArrayBuffer>;
  /** 世界变换矩阵（由 updateWorldMatrices 递归计算更新） */
  worldMatrix: Float32Array<ArrayBuffer>;
  /** 可选：该节点挂载的网格在 ParsedGlbScene.meshes 中的索引 */
  meshIndex?: number;
}

/**
 * 创建一个默认场景节点（localMatrix 与 worldMatrix 初始化为单位矩阵）
 */
export function createSceneNode(
  name: string,
  options: {
    children?: number[];
    localMatrix?: Float32Array<ArrayBuffer>;
    meshIndex?: number;
  } = {},
): SceneNode {
  const localMatrix = options.localMatrix ?? new Float32Array(16);
  if (!options.localMatrix) {
    mat4.identity(localMatrix);
  }
  const worldMatrix = new Float32Array(16);
  mat4.identity(worldMatrix);

  return {
    name,
    children: options.children ?? [],
    localMatrix,
    worldMatrix,
    meshIndex: options.meshIndex,
  };
}

/**
 * 【作业 2：场景图世界矩阵级联更新】
 *
 * 深度优先遍历（DFS）场景节点树，计算并更新每个节点的 worldMatrix：
 *   - 根节点：若传入 rootTransform，则 worldMatrix = rootTransform * node.localMatrix；
 *             否则 worldMatrix = node.localMatrix（可直接用 mat4.copy）。
 *   - 子节点：worldMatrix = parentWorldMatrix * node.localMatrix。
 *
 * 提示：
 * 1. 可编写一个内部递归函数 traverse(nodeIndex: number, parentWorld?: Mat4)：
 *    - 取出 const node = nodes[nodeIndex]; 若不存在则直接 return。
 *    - 若存在 parentWorld，调用 mat4.multiply(parentWorld, node.localMatrix, node.worldMatrix)；
 *      否则调用 mat4.copy(node.localMatrix, node.worldMatrix)。
 *    - 遍历 node.children，对每个 childIndex 递归调用 traverse(childIndex, node.worldMatrix)。
 * 2. 在主函数体中遍历 rootIndices，对每个 rootIndex 调用 traverse(rootIndex, rootTransform)。
 *
 * @param nodes 场景中的全部节点数组
 * @param rootIndices 场景根节点的索引列表
 * @param rootTransform 可选的整体归一化/全局根节点变换矩阵（例如将外部 .glb 居中缩放到标准视野）
 */
export function updateWorldMatrices(
  nodes: SceneNode[],
  rootIndices: number[],
  rootTransform?: Mat4,
): void {

  // [作业 2] 在此处实现场景图 DFS 递归级联计算 worldMatrix
  function dfs(node: SceneNode, cur_matrix: Mat4): void{
    if(!node){
      return;
    }

    mat4.multiply(cur_matrix, node.localMatrix, node.worldMatrix);

    for(const child_node of node.children){
      dfs(nodes[child_node], node.worldMatrix);
    }
  }
  
  const root_matrix: Float32Array = rootTransform ? rootTransform : mat4.identity();

  for(const root_idx of rootIndices){
    dfs(nodes[root_idx], root_matrix);
  }
}
