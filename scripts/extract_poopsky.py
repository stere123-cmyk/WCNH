#!/usr/bin/env python3
"""
提取poopsky mod的所有配方和数据
"""

import os
import json
import zipfile
from pathlib import Path

POOPSKY_JAR = r"I:\mc1\.minecraft\versions\通用厕所\mods\poopsky-2.1.1+NeoForge1.21.1-hotfix2.jar"
OUTPUT_DIR = r"E:\mcnh\recipes_output\poopsky"
Path(OUTPUT_DIR).mkdir(exist_ok=True)

def extract_poopsky():
    print(f"提取poopsky: {POOPSKY_JAR}")

    with zipfile.ZipFile(POOPSKY_JAR, 'r') as zf:
        namelist = zf.namelist()

        # 分类文件
        recipes = []
        loot_tables = []
        tags = []
        advancements = []
        other = []

        for name in namelist:
            if 'recipe' in name.lower() and name.endswith('.json'):
                recipes.append(name)
            elif 'loot_table' in name.lower():
                loot_tables.append(name)
            elif '/tags/' in name.lower() and name.endswith('.json'):
                tags.append(name)
            elif 'advancement' in name.lower() and name.endswith('.json'):
                advancements.append(name)
            else:
                other.append(name)

        print(f"\n配方: {len(recipes)}")
        print(f"战利品表: {len(loot_tables)}")
        print(f"标签: {len(tags)}")
        print(f"进度: {len(advancements)}")

        # 提取配方
        recipes_by_mod = {}
        for r in recipes:
            parts = r.split('/')
            if len(parts) >= 3:
                mod_id = parts[1]
                if mod_id not in recipes_by_mod:
                    recipes_by_mod[mod_id] = []
                recipes_by_mod[mod_id].append(r)

        print("\n配方按mod分组:")
        for mod_id, files in sorted(recipes_by_mod.items()):
            print(f"  {mod_id}: {len(files)}个配方")

        # 提取并保存poopsky的配方
        poopsky_recipes_dir = Path(OUTPUT_DIR) / "recipes" / "poopsky"
        poopsky_recipes_dir.mkdir(parents=True, exist_ok=True)

        for r in recipes:
            if '/poopsky/recipe/' in r:
                try:
                    data = json.loads(zf.read(r))
                    out_name = r.split('/')[-1]
                    with open(poopsky_recipes_dir / out_name, 'w', encoding='utf-8') as f:
                        json.dump(data, f, ensure_ascii=False, indent=2)
                except:
                    pass

        # 提取poopsky的tags
        poopsky_tags_dir = Path(OUTPUT_DIR) / "tags" / "poopsky"
        poopsky_tags_dir.mkdir(parents=True, exist_ok=True)

        for t in tags:
            if '/poopsky/tags/' in t:
                try:
                    data = json.loads(zf.read(t))
                    out_name = '/'.join(t.split('/')[-2:])
                    out_path = poopsky_tags_dir / out_name
                    out_path.parent.mkdir(parents=True, exist_ok=True)
                    with open(out_path, 'w', encoding='utf-8') as f:
                        json.dump(data, f, ensure_ascii=False, indent=2)
                except:
                    pass

        # 提取村民相关
        print("\n村民相关标签:")
        for t in tags:
            if 'villager' in t.lower() or 'job' in t.lower():
                print(f"  {t}")
                try:
                    data = json.loads(zf.read(t))
                    print(f"    内容: {data}")
                except:
                    pass

        # 提取所有tag文件内容预览
        print("\n所有POOPSKY TAGS:")
        for t in tags:
            if '/poopsky/' in t:
                try:
                    data = json.loads(zf.read(t))
                    print(f"\n{t}:")
                    print(f"  {json.dumps(data, ensure_ascii=False)[:200]}")
                except:
                    pass

        # 保存文件列表
        with open(Path(OUTPUT_DIR) / "file_list.txt", 'w', encoding='utf-8') as f:
            f.write("=== RECIPES ===\n")
            for r in sorted(recipes):
                f.write(r + '\n')
            f.write("\n=== LOOT_TABLES ===\n")
            for r in sorted(loot_tables):
                f.write(r + '\n')
            f.write("\n=== TAGS ===\n")
            for r in sorted(tags):
                f.write(r + '\n')

        print(f"\n文件列表已保存: {OUTPUT_DIR}/file_list.txt")

        # 提取关键配方
        print("\n关键配方文件:")
        key_recipes = [r for r in recipes if any(k in r.lower() for k in ['poop', 'fly', 'fecal', 'villager', 'trade'])]
        for kr in sorted(key_recipes)[:30]:
            print(f"  {kr}")

if __name__ == "__main__":
    extract_poopsky()
