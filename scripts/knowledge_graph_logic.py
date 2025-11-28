"""
Lógica principal del grafo de conocimiento y árbol de decisión
Define caminos de aprendizaje, valida prerequisitos y construye rutas personalizadas
"""

import json
from typing import List, Dict, Set, Optional
from datetime import datetime, timedelta


class Topic:
    def __init__(
        self,
        id: str,
        name: str,
        description: str,
        prerequisites: List[str],
        difficulty: int,
        estimated_time: int,
        category: str,
        key_concepts: List[str]
    ):
        self.id = id
        self.name = name
        self.description = description
        self.prerequisites = prerequisites
        self.difficulty = difficulty
        self.estimated_time = estimated_time
        self.category = category
        self.key_concepts = key_concepts


class KnowledgeGraph:
    """
    Grafo de conocimiento que gestiona las relaciones entre temas
    y construye rutas de aprendizaje personalizadas
    """
    
    def __init__(self):
        self.topics: Dict[str, Topic] = {}
        self.adjacency_list: Dict[str, List[str]] = {}
        self._build_graph()
    
    def _build_graph(self):
        """Construye el grafo completo de conocimiento con todas las rutas"""
        
        # Matemáticas: Suma → Fracciones → Álgebra → Ecuaciones → Derivadas
        topics_data = [
            # Matemáticas Básicas
            {
                "id": "mat-001",
                "name": "Suma Básica",
                "description": "Aprende a sumar números de un solo dígito",
                "prerequisites": [],
                "difficulty": 1,
                "estimated_time": 15,
                "category": "Matemáticas",
                "key_concepts": ["adición", "números naturales", "conteo"]
            },
            {
                "id": "mat-002",
                "name": "Resta Básica",
                "description": "Aprende a restar números de un solo dígito",
                "prerequisites": ["mat-001"],
                "difficulty": 2,
                "estimated_time": 15,
                "category": "Matemáticas",
                "key_concepts": ["sustracción", "diferencia", "números naturales"]
            },
            {
                "id": "mat-003",
                "name": "Multiplicación",
                "description": "Domina las tablas de multiplicar",
                "prerequisites": ["mat-001"],
                "difficulty": 3,
                "estimated_time": 30,
                "category": "Matemáticas",
                "key_concepts": ["multiplicación", "tablas", "producto"]
            },
            {
                "id": "mat-004",
                "name": "División",
                "description": "Aprende los conceptos básicos de división",
                "prerequisites": ["mat-003"],
                "difficulty": 4,
                "estimated_time": 25,
                "category": "Matemáticas",
                "key_concepts": ["división", "cociente", "divisor"]
            },
            # Fracciones
            {
                "id": "mat-005",
                "name": "Fracciones",
                "description": "Comprende y trabaja con fracciones",
                "prerequisites": ["mat-002", "mat-004"],
                "difficulty": 5,
                "estimated_time": 35,
                "category": "Matemáticas",
                "key_concepts": ["numerador", "denominador", "fracciones equivalentes"]
            },
            {
                "id": "mat-006",
                "name": "Operaciones con Fracciones",
                "description": "Suma, resta, multiplica y divide fracciones",
                "prerequisites": ["mat-005"],
                "difficulty": 6,
                "estimated_time": 40,
                "category": "Matemáticas",
                "key_concepts": ["común denominador", "simplificación", "operaciones"]
            },
            # Álgebra
            {
                "id": "mat-007",
                "name": "Introducción al Álgebra",
                "description": "Aprende sobre variables y expresiones algebraicas",
                "prerequisites": ["mat-006"],
                "difficulty": 6,
                "estimated_time": 45,
                "category": "Matemáticas",
                "key_concepts": ["variables", "expresiones", "términos"]
            },
            {
                "id": "mat-008",
                "name": "Álgebra Lineal",
                "description": "Trabaja con ecuaciones lineales y sistemas",
                "prerequisites": ["mat-007"],
                "difficulty": 7,
                "estimated_time": 50,
                "category": "Matemáticas",
                "key_concepts": ["pendiente", "intersección", "sistemas lineales"]
            },
            # Ecuaciones
            {
                "id": "mat-009",
                "name": "Ecuaciones Simples",
                "description": "Resuelve ecuaciones de primer grado",
                "prerequisites": ["mat-007"],
                "difficulty": 7,
                "estimated_time": 40,
                "category": "Matemáticas",
                "key_concepts": ["despejar", "igualdad", "solución"]
            },
            {
                "id": "mat-010",
                "name": "Ecuaciones Cuadráticas",
                "description": "Aprende a resolver ecuaciones de segundo grado",
                "prerequisites": ["mat-009"],
                "difficulty": 8,
                "estimated_time": 55,
                "category": "Matemáticas",
                "key_concepts": ["fórmula general", "discriminante", "raíces"]
            },
            # Derivadas
            {
                "id": "mat-011",
                "name": "Límites",
                "description": "Comprende el concepto de límite",
                "prerequisites": ["mat-008", "mat-010"],
                "difficulty": 9,
                "estimated_time": 60,
                "category": "Matemáticas",
                "key_concepts": ["límite", "continuidad", "infinito"]
            },
            {
                "id": "mat-012",
                "name": "Derivadas",
                "description": "Aprende a calcular derivadas",
                "prerequisites": ["mat-011"],
                "difficulty": 10,
                "estimated_time": 70,
                "category": "Matemáticas",
                "key_concepts": ["razón de cambio", "reglas de derivación", "tangente"]
            },
            
            # Inglés: Vocabulario → Tiempos verbales → Lectura
            {
                "id": "ing-001",
                "name": "Vocabulario Básico",
                "description": "Aprende palabras comunes en inglés",
                "prerequisites": [],
                "difficulty": 1,
                "estimated_time": 20,
                "category": "Inglés",
                "key_concepts": ["saludos", "números", "colores"]
            },
            {
                "id": "ing-002",
                "name": "Vocabulario Intermedio",
                "description": "Expande tu vocabulario con temas cotidianos",
                "prerequisites": ["ing-001"],
                "difficulty": 3,
                "estimated_time": 30,
                "category": "Inglés",
                "key_concepts": ["familia", "trabajo", "hobbies"]
            },
            {
                "id": "ing-003",
                "name": "Presente Simple",
                "description": "Aprende el tiempo presente simple",
                "prerequisites": ["ing-001"],
                "difficulty": 2,
                "estimated_time": 25,
                "category": "Inglés",
                "key_concepts": ["to be", "verbos regulares", "tercera persona"]
            },
            {
                "id": "ing-004",
                "name": "Presente Continuo",
                "description": "Domina el presente continuo",
                "prerequisites": ["ing-003"],
                "difficulty": 4,
                "estimated_time": 30,
                "category": "Inglés",
                "key_concepts": ["ing form", "acciones en progreso", "auxiliares"]
            },
            {
                "id": "ing-005",
                "name": "Pasado Simple",
                "description": "Aprende a hablar sobre el pasado",
                "prerequisites": ["ing-003"],
                "difficulty": 5,
                "estimated_time": 35,
                "category": "Inglés",
                "key_concepts": ["verbos irregulares", "did", "was/were"]
            },
            {
                "id": "ing-006",
                "name": "Futuro Simple",
                "description": "Expresa acciones futuras",
                "prerequisites": ["ing-004", "ing-005"],
                "difficulty": 6,
                "estimated_time": 30,
                "category": "Inglés",
                "key_concepts": ["will", "going to", "predicciones"]
            },
            {
                "id": "ing-007",
                "name": "Lectura Básica",
                "description": "Lee textos simples en inglés",
                "prerequisites": ["ing-002", "ing-003"],
                "difficulty": 5,
                "estimated_time": 40,
                "category": "Inglés",
                "key_concepts": ["comprensión", "vocabulario en contexto", "ideas principales"]
            },
            {
                "id": "ing-008",
                "name": "Lectura Intermedia",
                "description": "Comprende textos más complejos",
                "prerequisites": ["ing-007", "ing-006"],
                "difficulty": 7,
                "estimated_time": 50,
                "category": "Inglés",
                "key_concepts": ["inferencia", "vocabulario avanzado", "análisis"]
            },
        ]
        
        # Crear temas y lista de adyacencia
        for data in topics_data:
            topic = Topic(**data)
            self.topics[topic.id] = topic
            self.adjacency_list[topic.id] = data["prerequisites"]
    
    def validate_prerequisites(self, topic_id: str, mastered_topics: Set[str]) -> bool:
        """
        Valida si un usuario ha completado todos los prerequisitos
        para desbloquear un tema
        """
        if topic_id not in self.topics:
            return False
        
        prerequisites = self.adjacency_list[topic_id]
        return all(prereq in mastered_topics for prereq in prerequisites)
    
    def get_available_topics(self, mastered_topics: Set[str]) -> List[Topic]:
        """
        Retorna todos los temas disponibles para el usuario
        basado en sus temas dominados
        """
        available = []
        for topic_id, topic in self.topics.items():
            if topic_id not in mastered_topics:
                if self.validate_prerequisites(topic_id, mastered_topics):
                    available.append(topic)
        
        return sorted(available, key=lambda t: t.difficulty)
    
    def build_learning_path(
        self, 
        target_topic_id: str, 
        mastered_topics: Set[str]
    ) -> List[str]:
        """
        Construye una ruta de aprendizaje personalizada desde
        el estado actual del usuario hasta un tema objetivo
        """
        if target_topic_id not in self.topics:
            return []
        
        # BFS para encontrar el camino más corto
        from collections import deque
        
        queue = deque([(target_topic_id, [target_topic_id])])
        visited = {target_topic_id}
        
        while queue:
            current_id, path = queue.popleft()
            prerequisites = self.adjacency_list[current_id]
            
            # Si todos los prerequisitos están dominados, tenemos una ruta válida
            unmastered_prereqs = [p for p in prerequisites if p not in mastered_topics]
            
            if not unmastered_prereqs:
                return list(reversed(path))
            
            # Continuar explorando hacia atrás
            for prereq_id in unmastered_prereqs:
                if prereq_id not in visited:
                    visited.add(prereq_id)
                    queue.append((prereq_id, [prereq_id] + path))
        
        return []
    
    def get_topic_dependencies(self, topic_id: str) -> Dict:
        """
        Retorna el árbol completo de dependencias de un tema
        """
        if topic_id not in self.topics:
            return {}
        
        def build_tree(tid: str) -> Dict:
            topic = self.topics[tid]
            return {
                "id": tid,
                "name": topic.name,
                "difficulty": topic.difficulty,
                "prerequisites": [build_tree(prereq) for prereq in self.adjacency_list[tid]]
            }
        
        return build_tree(topic_id)
    
    def export_to_json(self) -> str:
        """Exporta el grafo completo a JSON para usar en la interfaz"""
        topics_export = []
        for topic in self.topics.values():
            topics_export.append({
                "id": topic.id,
                "name": topic.name,
                "description": topic.description,
                "prerequisites": topic.prerequisites,
                "difficulty": topic.difficulty,
                "estimatedTime": topic.estimated_time,
                "category": topic.category,
                "keyConcepts": topic.key_concepts
            })
        
        return json.dumps(topics_export, indent=2, ensure_ascii=False)


# Ejecutar y exportar
if __name__ == "__main__":
    graph = KnowledgeGraph()
    
    # Exportar a JSON
    json_output = graph.export_to_json()
    print("=== GRAFO DE CONOCIMIENTO GENERADO ===")
    print(json_output)
    
    # Ejemplo de uso
    print("\n=== EJEMPLO DE VALIDACIÓN ===")
    mastered = {"mat-001", "mat-002", "mat-003", "mat-004"}
    available = graph.get_available_topics(mastered)
    print(f"Temas disponibles: {[t.name for t in available]}")
    
    print("\n=== EJEMPLO DE RUTA DE APRENDIZAJE ===")
    path = graph.build_learning_path("mat-012", mastered)
    print(f"Ruta hacia Derivadas: {[graph.topics[tid].name for tid in path]}")
