#!/usr/bin/env python3
"""
从整合包mods文件夹提取所有配方信息
支持：KubeJS、JEI/REI配方、Forge配方JSON
"""

import os
import json
import zipfile
import re
from pathlib import Path
from collections import defaultdict

MODS_DIR = r"I:\mc1\.minecraft\versions\通用厕所\mods"
OUTPUT_DIR = r"E:\mcnh\recipes_output"
Path(OUTPUT_DIR).mkdir(exist_ok=True)

def extract_jar(jar_path, output_subdir):
    """解压jar文件到输出目录"""
    output_path = Path(OUTPUT_DIR) / output_subdir
    with zipfile.ZipFile(jar_path, 'r') as zf:
        zf.extractall(output_path)
    return output_path

def find_kubejs_recipes(base_dir):
    """查找KubeJS配方"""
    recipes = []
    kubejs_dir = base_dir / "kubejs" / "server_scripts"
    if kubejs_dir.exists():
        for js_file in kubejs_dir.rglob("*.js"):
            recipes.append({
                "source": f"kubejs:{js_file.parent.name}/{js_file.name}",
                "type": "kubejs_server",
                "path": str(js_file.relative_to(base_dir))
            })
    return recipes

def find_recipe_jsons(base_dir):
    """查找data/*/recipe/*.json配方"""
    recipes = []
    data_dir = base_dir / "data"
    if data_dir.exists():
        for recipe_json in data_dir.rglob("recipe/*.json"):
            try:
                with open(recipe_json, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                recipes.append({
                    "source": str(recipe_json.relative_to(base_dir)),
                    "type": "json",
                    "data": data
                })
            except:
                pass
    return recipes

def find_jei_recipes(base_dir):
    """查找JEI/REI配方"""
    recipes = []
    # JEI
    for jei_file in base_dir.rglob("*jei*.json"):
        if "recipe" in str(jei_file).lower():
            recipes.append({"source": str(jei_file), "type": "jei"})
    return recipes

def scan_mod(jar_path):
    """扫描单个mod jar"""
    mod_name = Path(jar_path).stem
    print(f"扫描: {mod_name}")

    try:
        with zipfile.ZipFile(jar_path, 'r') as zf:
            namelist = zf.namelist()

            # 收集信息
            info = {
                "mod_id": mod_name,
                "files": [],
                "kubejs_recipes": [],
                "json_recipes": [],
                "loot_tables": [],
                "tags": [],
            }

            # 分类文件
            for name in namelist:
                if 'kubejs' in name.lower():
                    info["files"].append(("kubejs", name))
                elif 'recipe' in name.lower() and name.endswith('.json'):
                    info["files"].append(("recipe_json", name))
                elif 'loot_table' in name.lower():
                    info["files"].append(("loot", name))
                elif '/tags/' in name.lower():
                    info["files"].append(("tag", name))

            return info

    except Exception as e:
        print(f"  错误: {e}")
        return None

def main():
    print(f"扫描mods目录: {MODS_DIR}")
    print("=" * 60)

    mods_info = []

    for jar_file in Path(MODS_DIR).glob("*.jar"):
        info = scan_mod(jar_file)
        if info:
            mods_info.append(info)

    # 输出摘要
    print("\n" + "=" * 60)
    print("MOD扫描结果:")
    print("=" * 60)

    # 按类型分组
    by_type = defaultdict(list)
    for info in mods_info:
        for ftype, fname in info["files"]:
            by_type[ftype].append((info["mod_id"], fname))

    for ftype, files in sorted(by_type.items()):
        print(f"\n{ftype.upper()} ({len(files)}个):")
        for mod, fname in files[:20]:  # 每个类型最多显示20个
            print(f"  [{mod}] {fname}")
        if len(files) > 20:
            print(f"  ... 还有 {len(files) - 20} 个")

    # 保存完整结果
    output_file = Path(OUTPUT_DIR) / "mods_scan_result.json"
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(mods_info, f, ensure_ascii=False, indent=2)
    print(f"\n结果已保存: {output_file}")

    # 特别关注poopsky
    print("\n" + "=" * 60)
    print("POOPSKY 详情:")
    print("=" * 60)
    for info in mods_info:
        if 'poopsky' in info["mod_id"].lower():
            print(f"Mod: {info['mod_id']}")
            print(f"文件总数: {len(info['files'])}")
            for ftype, fname in info["files"][:50]:
                print(f"  {ftype}: {fname}")

if __name__ == "__main__":
    main()
